import { connectMongoose } from "@/utils/mongooseUtils";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import User from "../../../../../../models/User";
import { step2Schema } from "@/lib/authFormsSchema";
import z from "zod";


export async function POST(req: NextRequest) {
  try {
    await connectMongoose();
    // دریافت و برسی توکن
    const cookieStore = await cookies();
    const token = cookieStore.get("reg_token");

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // اعتبار سنجی توکن
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined");
    }

    interface TokenPayload{
      userName:string ;
      email: string;
    }

    const { payload } = await jwtVerify<TokenPayload>(token.value, secret);
    
    const { userName, email } = payload;

    // برسی پسورد
    const { password, confirmPassword } = await req.json();

    if (!password || !confirmPassword) {
      return NextResponse.json(
        { message: "validation error" },
        { status: 422 },
      );
    }

    const validation = step2Schema.safeParse({ password, confirmPassword });

    if (!validation.success) {
      return NextResponse.json(
        { message: "validation error" },
        { status: 422 },
      );
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    // شمارش داکیومنت ها 
    const countUsers = await User.countDocuments()    
    // ثبت کاربر
    const user = {
      userName,
      email,
      password: hashedPassword,
      role : countUsers > 0 ? "user" : "admin"
    };

    await User.create(user);
    const response = NextResponse.json(
      { message: "registered successfully" },
      { status: 200 },
    );
    response.cookies.delete("reg_token"); // حذف توکن مرحله اول
    return response;
  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
