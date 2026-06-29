import { serverEditCategorySchema } from "@/lib/editCategorySchema";
import { adminAuth } from "@/utils/adminAuth";
import { connectMongoose } from "@/utils/mongooseUtils";
import { NextRequest, NextResponse } from "next/server";
import Category from "../../../../../../models/Category";


export async function PATCH(
    req:NextRequest ,
    { params }: { params: Promise<{ categoryId: string }> }){

    const body = await req.json()
    const { categoryId } = await params;
    

    try{
        await connectMongoose()
        const authentication = await adminAuth(req);
        if (!authentication.ok) {
        return NextResponse.json(
            {
            success: false,
            message: "Unauthorized",
            },
            { status: 401 }
        )};

        const parsedBody = serverEditCategorySchema.safeParse(body)

        if(!parsedBody.success){
            return NextResponse.json(
            {
            success: false,
            message: "bad request",
            },
            { status: 400 }
        )};

        const {name , slug} = parsedBody.data;

        const updatedCategory = await Category
        .findByIdAndUpdate(categoryId, { name , slug} , {new: true , runValidators: true})
        .select("-__v")
        .lean()

        if(!updatedCategory){
            return NextResponse.json(
            {
            success: false,
            message: "category not found",
            },
            { status: 404 }
        )}; 
        
        return NextResponse.json({
        success: true,
        category: updatedCategory,
        });



    }catch(err){
        return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
    }


    
}