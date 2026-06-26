"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation , useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { categorySchema } from "@/lib/categorySchema";
import { CategoryT } from "@/types";
import z from "zod";

type FormData = z.infer<typeof categorySchema>

export default function AddCategory({ categories }: {categories: CategoryT[]}) {
  const {register , handleSubmit , reset , control , formState : {errors}} = useForm<FormData>({
    resolver : zodResolver(categorySchema),
    defaultValues: {
      name: "",
      slug: "",
      parentCategory: "null",
    },
  })
  const queryClient = useQueryClient();  

  const addCategoryMutation = useMutation({
    mutationFn : async (data: FormData)=>{
      await axios.post("/api/products/categories" , data)
    },
    onSuccess: ()=>{
      queryClient.invalidateQueries({
        queryKey : ["categories"]
      })
      toast.success("دسته بندی جدید اضافه شد")
      reset()
    },
    onError: ()=>{
      toast.error("خطایی رخ داد")
    }
  })

  const addCategory = (data: FormData) => {    
    addCategoryMutation.mutate({
      ...data,
      parentCategory: data.parentCategory === "null"
        ? null
        : data.parentCategory,
    });
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className={"font-bold text-[22px]"}>ایجاد دسته‌بندی</CardTitle>
          <CardDescription className={"text-[18px]"}>
            یک دسته‌بندی جدید برای محصولات ایجاد کنید
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form noValidate onSubmit={handleSubmit(addCategory)}>
           
            <div className="space-y-2 mb-6">
              <label className="text-sm font-medium mb-1 block">نام دسته‌بندی</label>
              <Input
              aria-invalid={!!errors.name} 
              {...register("name")} 
              placeholder="مثلاً: لپ‌تاپ گیمینگ" />
            {errors.name && <p className="text-red-500 px-1">{errors.name.message}</p>}
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium mb-1 block">اسلاگ</label>
              <Input
              aria-invalid={!!errors.slug} 
              {...register("slug")} 
              placeholder="gaming-laptops" />
            </div>
            {errors.slug && <p className="text-red-500 mt-2 px-1">{errors.slug.message}</p>}

            <div className="my-6">
              <label className="text-sm font-medium">دسته والد</label>
              <Controller
              name="parentCategory"
              control={control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  value={field.value || "null"}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="انتخاب دسته والد (اختیاری)" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="null">بدون والد (ریشه)</SelectItem> 
                    {categories.map((cat)=> (
                      <SelectItem 
                      key={cat._id}
                      value={cat._id}>
                        {cat.name} 
                        <span>(سطح {cat.path.length + 1})</span>
                      </SelectItem>
                    ))}                   
                  </SelectContent>
                </Select>
              )}
            />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button onClick={() => reset()} type={"button"} variant="outline">انصراف</Button>
              <Button type="submit">ایجاد دسته‌بندی</Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}