"use client"
import ErrorMessage from "@/components/formPages/ErrorMessage"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,  
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { editCategorySchema } from "@/lib/editCategorySchema"
import { CategoryT } from "@/types"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import z from "zod"

interface Tprops{
    id: string;
    name: string;
    slug: string;
}

type Tform = z.infer<typeof editCategorySchema>

export function CategoryEditForm({ id ,name , slug }: Tprops) {
  const queryClient = useQueryClient()
    const {register , reset , handleSubmit , formState : {errors}} = useForm<Tform>({
        resolver : zodResolver(editCategorySchema),
        defaultValues: {
          name,
          slug
        }
    }) 

    const editCategoryMutation = useMutation({
        mutationFn: async (data: Tform)=>{
            const res = await axios
            .patch<{category: CategoryT}>(`http://localhost:3000/api/products/categories/${id}`, data)
            return res.data.category
        },
        onSuccess: (data)=>{
            toast.success("تغیرات ذخیره شد.")
            queryClient.setQueriesData({queryKey: ["categories"]} , (old: {categories: CategoryT[]} | undefined)=>{
              if(!old) return;

              const newCategories = old.categories.map((cat)=>{
               return cat._id === id  ? data : cat
              });

              return{
                ...old,
                categories: newCategories 
              };               
            })
            
        },
        onError: ()=>{
            toast.error("خطایی رخ داد")
        }
    })

    const editHandler = (data: Tform)=>{      
        editCategoryMutation.mutate(data)
    }
    
  return (
    <Dialog 
    onOpenChange={(isOpen)=>{
      !isOpen && reset({name , slug})
    }}>
        <DialogTrigger asChild className="w-16">
          <Button variant="outline" >ویرایش</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <form onSubmit={handleSubmit(editHandler)}>
            <DialogHeader>
              <DialogTitle>ویرایش دسته بندی</DialogTitle>            
            </DialogHeader>
            <FieldGroup className="my-10">
              <Field>
                <Label className="text-[13px] text-[#727272]" htmlFor="name">نام دسته بندی</Label>
                <Input {...register("name")} id="name" />
              </Field>
              {errors.name?.message && <ErrorMessage message={errors.name?.message}/>}
              <Field>
                <Label className="text-[13px] text-[#727272]" htmlFor="slug">اسلاگ</Label>
                <Input {...register("slug")} id="slug"  />
              </Field>
              {errors.slug?.message && <ErrorMessage message={errors.slug?.message}/>}
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" onClick={()=>reset({name , slug})}>انصراف</Button>
              </DialogClose>
              <Button type="submit">ذخیره تغیرات</Button>
            </DialogFooter>
          </form>
        </DialogContent>
    </Dialog>
  )
}
