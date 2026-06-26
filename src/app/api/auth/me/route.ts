import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function GET(req: NextRequest) {
    const token = req.cookies.get("auth_token")?.value      

    if(!token){
        return NextResponse.json({message : "Unauthorized"} , {status : 401})
    }

    try{
        const secret = new TextEncoder().encode(process.env.JWT_SECRET); 
        const {payload} = await jwtVerify(token , secret)
        return NextResponse.json({user : payload} , {status : 200})

    }catch(err){
        return NextResponse.json({message : "Unauthorized"} , {status : 401})        
    }
} 