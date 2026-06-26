import { connectMongoose } from "@/utils/mongooseUtils";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "../../../../../models/User";
import { loginSchema } from "@/lib/authFormsSchema";
import { SignJWT } from "jose";
import { UserServer } from "@/types";


interface LoginBody {
  email?: string;
  password?: string;
}

export async function POST(req: NextRequest) {
  try {
    await connectMongoose();
    const { email, password }: LoginBody = await req.json();

    // اعتبار سنجی ورودی ها
    if (!email || !password) {
      return NextResponse.json(
        { message: "Unprocessable Entity" },
        { status: 422 },
      );
    }
    const validation = loginSchema.safeParse({ email, password });
    if (!validation.success) {
      return NextResponse.json(
        { message: "Unprocessable Entity" },
        { status: 422 },
      );
    }

    // جستوجوی کاربر
    const user = await User.findOne({ email })
      .select("_id userName password email role createdAt")
      .lean<UserServer>();

    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 },
      );
    }
    // برسی رمز عبور
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 },
      );
    }
    // ساخت توکن
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);

    const token = await new SignJWT({
      id: user._id.toString(),
      userName: user.userName,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("3h")
      .sign(secret);

    const response = NextResponse.json(
      { message: "login successfull", role: user.role },
      { status: 200 },
    );

    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 3,
      sameSite: "strict",
    });

    return response;
  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
