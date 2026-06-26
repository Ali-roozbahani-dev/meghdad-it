"use client"
import { MoreHorizontalIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,  
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { DeleteDialog } from "./DeleteDialog";
import { MdOutlineEdit } from "react-icons/md";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

interface PropsT{
    productId: string;
    setSelectedProducts: Dispatch<SetStateAction<string[]>>;    
}


export default function ActionBtn({productId , setSelectedProducts}: PropsT){
    const queryClient = useQueryClient()

    const delProductMutation = useMutation({
        mutationFn: async (productId: string)=> (
            await axios.delete(`/api/products/${productId}`)
        ),
        onSuccess: ()=>{
            setSelectedProducts((prev)=> {
            return  prev.includes(productId) ?
                    prev.filter((id)=> id != productId) :
                    prev
                })
            queryClient.invalidateQueries({
                queryKey: ["adminProducts"]
            })
            toast.success("محصول حذف شد")
        },
        onError: ()=> {
            toast.error("خطایی رخ داد")            
        }
    })
    

    return (
        <DropdownMenu >
            <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="size-10">
                <MoreHorizontalIcon />
                <span className="sr-only">Open menu</span>
            </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={"rounded-none p-0"}>
                <Button
                asChild
                variant="secondary"
                className="w-full rounded-none justify-start"
                >
                <Link
                    href={`/panel/admin/products/${productId}/edit`}
                >
                    <MdOutlineEdit className="size-6" />
                    ویرایش
                </Link>
                </Button>               
                                
                <DropdownMenuSeparator className={"my-0"}/>

                <DeleteDialog 
                className={"w-full rounded-none justify-start"}
                delMutation={delProductMutation} 
                payload={productId}
                message={"میخواهید این محصول حذف شود ؟"}
                />
                                
            </DropdownMenuContent>
        </DropdownMenu>
    )
}