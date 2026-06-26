import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectMongoose } from "@/utils/mongooseUtils";
import Product from "../../../../../models/Product";
import { adminAuth } from "@/utils/adminAuth";
import path from "path";
import fs from "fs/promises";
import { ProductT } from "@/types";


export async function DELETE(req: NextRequest) {
  try {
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

    await connectMongoose();

    const body = await req.json();
    const { ids } = body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "The list of IDs is not valid",
        },
        { status: 400 }
      );
    }

    const invalidIds = ids.filter(
      (id) => !mongoose.Types.ObjectId.isValid(id)
    );

    if (invalidIds.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "invalid data",
          invalidIds,
        },
        { status: 400 }
      );
    }

    const products = await Product.find({
      _id: { $in: ids },
    })
      .select("images")
      .lean<Pick<ProductT, "images">[]>();

    const result = await Product.deleteMany({
      _id: { $in: ids },
    });

    for (const product of products) {
      for (const image of product.images) {
        try {
          const filePath = path.join(
            process.cwd(),
            "public",
            image.url
          );

          await fs.unlink(filePath).catch(
            (err: NodeJS.ErrnoException) => {
              if (err.code !== "ENOENT") {
                throw err;
              }
            }
          );
        } catch (err) {
          console.error(
            `Failed to delete image: ${image.url}`,
            err
          );
        }
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: `${result.deletedCount} محصول حذف شد`,
        deletedCount: result.deletedCount,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Bulk Delete Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "erroe server",
      },
      {
        status: 500,
      }
    );
  }
}