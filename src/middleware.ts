import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './utils/verifyToken';


export async function middleware(request : NextRequest) {
  const { pathname } = request.nextUrl;  
  
  const secretKey = process.env.JWT_SECRET;  
  if (!secretKey) {
    throw new Error("JWT_SECRET is not defined");
  }
  const secret = new TextEncoder().encode(secretKey);    

  
  
  
  if (pathname.startsWith('/panel')) {
    const auth_token = request.cookies.get("auth_token"); 
    
    if(!auth_token){
      return NextResponse.redirect(new URL("/auth/login", request.url));        
    }   
    
    try{
      const payload  = await verifyToken(auth_token.value, secret);
      const { role } = payload; 

      if(pathname === "/panel"){
        if(role === "user") return NextResponse.redirect(new URL("/panel/user", request.url));  
        return NextResponse.redirect(new URL("/panel/admin", request.url));      
      }

      if(pathname.startsWith("/panel/user")){
        if(role === "user") return NextResponse.next();  
        return NextResponse.redirect(new URL("/panel/admin", request.url));        
      }

      if(pathname.startsWith("/panel/admin")){
        if(role === "user") return NextResponse.redirect(new URL("/panel/user", request.url));                  
        return NextResponse.next();  
      }     

    }catch(err){
      return NextResponse.redirect(new URL("/auth/login", request.url));      
    }
  }

  if(pathname.startsWith("/auth")){
    const auth_token = request.cookies.get("auth_token");
    if(auth_token){
      try{
        const payload  = await verifyToken(auth_token.value, secret);
        const { role } = payload; 

        if(role === "user") return NextResponse.redirect(new URL("/panel/user", request.url));  
        return NextResponse.redirect(new URL("/panel/admin", request.url));
  
      }catch(err){
        return NextResponse.next();      
      }
    }
  }

  if(pathname === "/auth/register/step2"){
    const reg_token = request.cookies.get("reg_token");
    if(reg_token){
      try{
        await verifyToken(reg_token.value, secret); 
        return NextResponse.next();
      }catch(err){
        return NextResponse.redirect(new URL("/auth/register/step1", request.url));      
      }
    }
  }    
  

  return NextResponse.next();
}


export const config = {
  matcher: ['/auth/:path*' , '/panel/:path*'],
};
