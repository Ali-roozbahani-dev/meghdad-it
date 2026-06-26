import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectMongoose } from "@/utils/mongooseUtils";
import Product from "../../../../../models/Product";
import { adminAuth } from "@/utils/adminAuth";
import path from "path";
import fs from "fs/promises";
import { serverProductSchema } from "@/lib/serverProductSchema";
import { Id, NewProductImage, ProductColor, ProductImage, ProductT, SpecificationSection } from "@/types";


interface RouteParams {
  params: Promise<{ productId: Id;}>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  
  try {
    await connectMongoose();

    const { productId } = await params;
    
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        {
          success: false,
          message: "Product ID is invalid",
        },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId)
      .select("-__v")
      .populate("category", "name slug path _id")
      .lean<ProductT>()

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "product not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      product,
    },
    { status: 200 });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Error receiving product",
      },
      { status: 500 }
    );
  }
}







export async function DELETE(req: NextRequest,{ params }: RouteParams) {
  try {
    await connectMongoose();

    const authentication = await adminAuth(req);

    if (!authentication.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const { productId } = await params;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        {
          success: false,
          message: "Product ID is invalid",
        },
        { status: 400 }
      );
    }

    const product = await Product.findByIdAndDelete(
      productId
    ).select("-__v").lean<ProductT>();

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "product not found",
        },
        { status: 404 }
      );
    }

    for (const image of product.images) {
      try {
        const filePath = path.join(
          process.cwd(),
          "public",
          image.url
        );

        await fs.unlink(filePath).catch((err: NodeJS.ErrnoException) => {
          if (err.code !== "ENOENT") {
            throw err;
          }
        });
      } catch (err) {
        console.error(
          `Failed to delete image: ${image.url}`,
          err
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "product deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "server error",
      },
      { status: 500 }
    );
  }
}








export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    await connectMongoose();

    const { productId } = await params;

    const formData = await req.formData();

    const title = formData.get("title");
    const model = formData.get("model");
    const category = formData.get("category");
    const review = formData.get("review");

    const colorsValue = formData.get("colors");

    const colors: ProductColor[] =
      typeof colorsValue === "string"
        ? JSON.parse(colorsValue)
        : [];

    const fullSpecificationsValue = formData.get("fullSpecifications");

    const fullSpecifications: SpecificationSection[] = 
    typeof fullSpecificationsValue === "string"
    ? JSON.parse(fullSpecificationsValue)
    : [];

    const existingImagesValue = formData.get("existingImages");

    const existingImages: NewProductImage[] = 
    typeof existingImagesValue === "string"
    ? JSON.parse(existingImagesValue)
    : [];


    const imageFiles = formData.getAll("images");

    const uploadDir = path.join(
      process.cwd(),
      "public/uploads/products"
    );

    await fs.mkdir(uploadDir, { recursive: true });

    const uploadedImages: Omit<ProductImage,"_id">[] = [];

    for (const file of imageFiles) {
      if (!(file instanceof File)) continue;

      try {
        const buffer = Buffer.from(await file.arrayBuffer());

        const fileName = `${crypto.randomUUID()}-${file.name}`;
        const filePath = path.join(uploadDir, fileName);

        await fs.writeFile(filePath, buffer);

        uploadedImages.push({
          id: crypto.randomUUID(),
          url: `/uploads/products/${fileName}`,
        });
      } catch (err) {
        console.error("Upload error:", err);
      }
    }

    const product = await Product
    .findById(productId)
    .select("images")
    .lean<Pick<ProductT,"images">>()

    if (!product) {
      return NextResponse.json(
        { success: false, message: "product not found" },
        { status: 404 }
      );
    }

  
    const safeExistingImages =
      Array.isArray(existingImages) && existingImages.length > 0
        ? existingImages
        : product.images;

  
    const removedImages = product.images.filter(
      (oldImage) =>
        !safeExistingImages.some((img) => img.id === oldImage.id)
    );

    for (const image of removedImages) {
      try {
        const filePath = path.join(
          process.cwd(),
          "public",
          image.url
        );

        // فقط اگر فایل وجود داشت حذف کن
        await fs.unlink(filePath).catch((err) => {
          if (err.code !== "ENOENT") {
            console.error("Image delete error:", err);
          }
        });
      } catch (err) {
        console.error("Delete loop error:", err);
      }
    }

    const finalImages = [
      ...safeExistingImages,
      ...uploadedImages,
    ];

    const minPrice =
      colors.length > 0
        ? Math.min(...colors.map((c) => Number(c.price)))
        : 0;

    const parsed = serverProductSchema.safeParse({
      title,
      model,
      category,
      minPrice,
      review,
      colors,
      fullSpecifications,
      images: finalImages,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "invalid data",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      parsed.data,
      {
        new: true,
        runValidators: true,
      }
    )
    .populate({
          path: "category",
          select: "name slug path",
          populate: {
            path: "path",
            select: "name",
          },
        })
    .select("-__v").lean<ProductT>()

    return NextResponse.json({
      success: true,
      message: "product updated",
      product: updatedProduct,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        message: "server error",
      },
      { status: 500 }
    );
  }
}
