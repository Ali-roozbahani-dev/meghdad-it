import { connectMongoose } from "@/utils/mongooseUtils";
import { NextRequest, NextResponse } from "next/server";
import User from "../../../../../../models/User";
import { SignJWT } from "jose";
import { step1Schema } from "@/lib/authFormsSchema";

export interface Reg1Body{
  userName?: string;
  email?: string;
}

export async function POST(req: NextRequest) {
  try {
    await connectMongoose();
    const { userName, email }:Reg1Body = await req.json();

    const validation = step1Schema.safeParse({ userName, email });
    if (!validation.success) {
      return NextResponse.json(
        { message: "validation error" },
        { status: 422 },
      );
    }

    const user = await User
    .findOne({ email })
    .select("_id")
    .lean();

    if (user) {
      return NextResponse.json(
        { message: "email has already exist." },
        { status: 409 },
      );
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined");
    }

    const token = await new SignJWT({ userName, email })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("15min")
      .sign(secret);

    const response = NextResponse.json(
      { message: "step1 is successfull" },
      { status: 200 },
    );

    response.cookies.set("reg_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 15,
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
