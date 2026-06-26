import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/utils/adminAuth";
import { connectMongoose } from "@/utils/mongooseUtils";
import User from "../../../../../models/User";
import { Id, UserClient } from "@/types";
import { AdminEditUserSchema } from "@/lib/authFormsSchema";
import { Types } from "mongoose";


interface RouteParams {
  params: Promise<{ user_id: Id;}>;
}

export async function DELETE(req: NextRequest, {params}: RouteParams) {
  const auth = await adminAuth(req);

  if (!auth.ok) {
    return NextResponse.json(
      { message: auth.reason },
      { status: 401 }
    );
  }

  try {
    await connectMongoose();

    const { user_id } = await params;

    const deletedUser = await User.findByIdAndDelete(user_id);

    if (!deletedUser) {
      return NextResponse.json(
        { message: "user not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "user deleted successfully" },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}



export async function PATCH(req: NextRequest, {params}: RouteParams) {
  const auth = await adminAuth(req);  

  if (!auth.ok) {
    return NextResponse.json(
      { message: auth.reason },
      { status: 401 }
    );
  }

  try {
    await connectMongoose();

    const { user_id } = await params;
    const body = await req.json();

    if (!Types.ObjectId.isValid(user_id)) {
      return NextResponse.json(
        {
          success: false,
          message: "invalid user id",
        },
        { status: 400 }
      );
    }

    const validationBody = AdminEditUserSchema.safeParse(body)

    if(!validationBody.success){
    return NextResponse.json(
        {
          success: false,
          message: "invalid data",
          errors: validationBody.error.flatten(),
        },
        { status: 400 }
      );
    }

    const updatedUser = await User.findByIdAndUpdate(
      user_id,
      validationBody.data,
      {
        new: true,
        runValidators: true,
      }
    ).select("-__v -password -updatedAt").lean<UserClient>();

    if (!updatedUser) {
      return NextResponse.json(
        { message: "user not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "user updated successfully",
        user: updatedUser,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}