"use client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useRouter } from "next/navigation";
import toast from "react-hot-toast"
import { BiLogOut } from "react-icons/bi";

export default function LogOutBtn(){
    const queryClient = useQueryClient()    
    const router = useRouter()

    const logOutMutation = useMutation({
        mutationFn : async ()=>{
            await axios.post("/api/auth/logout");
        },
        onSuccess : ()=>{
            queryClient.invalidateQueries({
                queryKey: ["user"]
            })
            router.push("/auth/login")
        },
        onError : ()=>{
            toast.error("connection error")
        }
    })

    const logOutHandler = ()=>{
        logOutMutation.mutate()
    }


    return (
        <button disabled={logOutMutation.isPending} className="flex items-center gap-2" onClick={logOutHandler}>
          <BiLogOut size={25} />
          <span className="group-data-[collapsible=icon]:hidden">خروج از حساب</span>
        </button>
    )
}