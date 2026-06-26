"use client"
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
import { FaRegTrashAlt } from "react-icons/fa"
import { UseMutationResult } from "@tanstack/react-query"
import { AxiosResponse } from "axios"

interface PropsT<TPayload>{
  className: string; 
  disabledStatus?: boolean; 
  delMutation: UseMutationResult<AxiosResponse, Error, TPayload, unknown>; 
  payload: TPayload; 
  message: string;
}

export function DeleteDialog<TPayload>({
  className="", 
  disabledStatus=false , 
  delMutation , 
  payload , 
  message}: PropsT<TPayload>) {

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button  
        disabled={disabledStatus}       
        variant="destructive" 
        className={className}>
            <FaRegTrashAlt className="size-5"/>
            حذف
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>{message}</AlertDialogTitle>          
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">انصراف</AlertDialogCancel>
          <AlertDialogAction 
          onClick={()=> delMutation.mutate(payload)}
          disabled={delMutation.isPending}
          variant="destructive">حذف</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
