import {
  AlertDialog,  
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { FormEdit } from "./FormEdit"
import { FiEdit2 } from "react-icons/fi";
import { UserClient } from "@/types";


export function EditeModal({user}: {user: UserClient}) {
  


  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className={"rounded-none w-full py-2"} variant="outline">
            <FiEdit2 />
            ویرایش کاربر
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className={"flex pb-4"}>
            <FiEdit2 className="me-2 text-[25px]"/>
            <span className="text-[20px] font-bold">ویرایش کاربر</span>
          </AlertDialogTitle>
          <AlertDialogDescription className="sr-only">
            ویرایش اطلاعات کاربر
          </AlertDialogDescription>
          <FormEdit user={user}/>
        </AlertDialogHeader>
        <AlertDialogCancel>انصراف</AlertDialogCancel>
        
      </AlertDialogContent>
    </AlertDialog>
  )
}
