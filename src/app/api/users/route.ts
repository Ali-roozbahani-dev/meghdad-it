import { NextRequest, NextResponse } from "next/server";
import User from "../../../../models/User";
import { adminAuth } from "@/utils/adminAuth";
import { connectMongoose } from "@/utils/mongooseUtils";
import { UserClient } from "@/types";

export async function GET(req: NextRequest) {
    const auth = await adminAuth(req);
    const urlSearchParams = req.nextUrl.searchParams
    const page = Number(urlSearchParams.get("page")) || 1;
    const limit = Number(urlSearchParams.get("limit")) || 8;
    const search = urlSearchParams.get("search") || "";    
    
    if(!auth.ok) return NextResponse.json({message : auth.reason} , {status : 401})
        const query = search ?
         {
            $or: [
                { userName: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ],
            }
        : {};
    
        
    try{
        await connectMongoose()
        const users = await User
        .find(query)
        .select("userName email role createdAt")
        .skip((page - 1) * limit)
        .limit(limit)
        .lean<UserClient[]>()
        const total = await User.countDocuments(query)
        return NextResponse.json({usersList : users , total} , {status : 200})
        

    }catch(err){
        return NextResponse.json({message : "internal server error"} , {status : 500})        
    }     

    
}