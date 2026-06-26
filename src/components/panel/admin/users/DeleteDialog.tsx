import { Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent, 
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import toast from "react-hot-toast"
import { Spinner } from "@/components/ui/spinner"

export function DeleteDialog({id}: {id: string}) {
  const queryClient = useQueryClient();  
  
  const delUserMutation = useMutation({
    mutationFn : async (id: string)=> {
      await axios.delete(`/api/users/${id}`)
    },
    onSuccess : ()=> {
      toast.success("کاربر با موفقیت حذف شد")
      queryClient.invalidateQueries({
        queryKey : ["admin-users"]
      })
    },
    onError : ()=>{
      toast.error("خطای اتصال به شبکه")      
    } 
  })
 
  
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className={"rounded-none w-full py-2"} variant="destructive">
            <Trash2Icon />            
            حذف کاربر
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>آیا میخواهید کاربر حذف شود ؟</AlertDialogTitle>                  
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">انصراف</AlertDialogCancel>
          <AlertDialogAction 
          disabled={delUserMutation.isPending}
          onClick={() => delUserMutation.mutate(id)} 
          variant="destructive">
            {delUserMutation.isPending ?
            <Spinner /> :
            "حذف کاربر"
            }            
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
