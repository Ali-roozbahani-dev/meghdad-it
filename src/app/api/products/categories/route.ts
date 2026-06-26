import { connectMongoose } from "@/utils/mongooseUtils";
import Category from "../../../../../models/Category";
import { NextRequest, NextResponse } from "next/server";
import { categorySchema } from "@/lib/categorySchema";
import { CategoryT, Id } from "@/types";

export async function GET() {
  try {
    await connectMongoose();

    const categories = await Category.find()
      .populate("parentCategory", "name slug")
      .select("-__v")
      .sort({ createdAt: -1 })
      .lean<CategoryT[]>()

    return NextResponse.json(
      {
        success: true,
        categories,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Error retrieving categories",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectMongoose();

    const body = await request.json();

    const validation = categorySchema.safeParse(body)

    if(!validation.success){
      return NextResponse.json(
      {
        success: false,
        errors: validation.error.flatten(),        
      },
      { status: 400 }
    );
    }


    const { name, slug, parentCategory } = validation.data;

    let path: Id[] = [];

    if (parentCategory) {
      const parent = await Category
      .findById(parentCategory)
      .select("path _id")
      .lean<Pick<CategoryT,"path" | "_id">>();

      if (!parent) {
        return NextResponse.json(
          {
            success: false,
            message: "Parent category not found",
          },
          { status: 404 }
        );
      }

      path = [...parent.path, parent._id];
    }

    const category = await Category.create({
      name,
      slug,
      parentCategory: parentCategory || null,
      path
    });

    return NextResponse.json(
      {
        success: true,
        message: "Category created successfully",
        category,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Error creating category",
      },
      { status: 500 }
    );
  }
}