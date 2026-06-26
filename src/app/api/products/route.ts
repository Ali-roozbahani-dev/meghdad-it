import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import Product from "../../../../models/Product";
import { serverProductSchema } from "@/lib/serverProductSchema";
import { connectMongoose } from "@/utils/mongooseUtils";
import Category from "../../../../models/Category";
import { FilterQueries, Id, ProductColor, ProductT, SpecificationSection } from "@/types";



export async function GET(req: NextRequest) {
  try {
    await connectMongoose();

    const searchParams = req.nextUrl.searchParams;

    const page = Number(searchParams.get("page")) || 1;

    const limit = Number(searchParams.get("limit")) || 5;

    const search = searchParams.get("search") || "";

    const category = searchParams.get("category");

    const minPrice =  Number(searchParams.get("minPrice")) || 0;

    const maxPrice =  Number(searchParams.get("maxPrice")) || 1000000000;

    
    const skip = (page - 1) * limit;

    
    const filter: FilterQueries = {};

    if (search.trim()) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          model: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    let categoryIds: Id[] = [];

    if (category && category !== "all") {      

      const children = await Category.find({
        path: category,
      }).select("_id")
      .lean<{_id : Id}[]>();

      categoryIds = [
        category,
        ...children.map((c) => c._id),
      ];

      filter.category = {
        $in: categoryIds,
      };
    }

    filter.minPrice = {
      $gte: minPrice,
      $lte: maxPrice,
    };

    const [products, totalProducts] = await Promise.all([
      Product.find(filter)
        .populate({
          path: "category",
          select: "name slug path",
          populate: {
            path: "path",
            select: "name",
          },
        })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Product.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      products,

      pagination: {
        page,
        limit,
        totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Error receiving products",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectMongoose()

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
    

    const minPrice = Math.min(
      ...colors.map((color) => color.price)
    );

    const fullSpecificationsValue = formData.get("fullSpecifications");

    const fullSpecifications: SpecificationSection[] = 
    typeof fullSpecificationsValue === "string"
    ? JSON.parse(fullSpecificationsValue)
    : [];

    const imageFiles = formData
    .getAll("images")
    .filter((item): item is File => item instanceof File);
    
    const uploadDir = path.join(
      process.cwd(),
      "public/uploads/products"
    );
    
    await fs.mkdir(uploadDir, { recursive: true });
    
    
    const uploadedImages = await Promise.all(
      imageFiles.map(async (file) => {
        const buffer = Buffer.from(await file.arrayBuffer());
        
        const fileName = `${crypto.randomUUID()}-${file.name}`;
        const filePath = path.join(uploadDir, fileName);
        
        await fs.writeFile(filePath, buffer);
        
        return {
          id: crypto.randomUUID(),
          url: `/uploads/products/${fileName}`,
        };
      })
    );
    
    
    const parsed = serverProductSchema.safeParse({
      title,
      model,
      category,
      minPrice,
      review,
      colors,
      fullSpecifications,
      images: uploadedImages,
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


    const created = await Product.create(parsed.data);

    const product = await Product.findById(created._id)
      .select("-__v")
      .lean<ProductT>();

    return NextResponse.json(
      {
        success: true,
        message: "Product registered successfully",
        product,
      },
      { status: 201 }
    );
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



