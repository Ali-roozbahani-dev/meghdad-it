"use client"
import { useAuth } from "@/hooks/get/useAuth"
import { DashboardLoading } from "./DashboardLoading";


export default function UserDetail(){
    const {data : user , isPending , error} = useAuth();


    if (isPending || !user) return <DashboardLoading />;

    if(error){
        return <div>خطا در دریافت اطلاعات.</div>
    }
    

    const {userName , email , createdAt} = user;

    return (
        <>
        
        <div className="rounded-lg shadow-[0_0_5px_5px_#caccce] px-7 py-4 w-max mx-auto mt-8">
            <p className="my-4">
                <span className="font-bold text-[20px] pe-2">نام کاربری : </span>
                <span>{userName}</span>
            </p>
            <p className="my-4">
                <span className="font-bold text-[20px] pe-2">ایمیل : </span>
                <span>{email}</span>
            </p>
            <p className="my-4">
                <span className="font-bold text-[20px] pe-2">تاریخ ثبت نام : </span>
                <span>{new Date(createdAt).toLocaleDateString("fa-IR")}</span>
            </p>
        </div>
        </>
)
}