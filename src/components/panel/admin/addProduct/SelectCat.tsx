"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CategoryT } from "@/types";
import { ProductFormInput } from "@/types/productFormT";
import { Controller, useFormContext } from "react-hook-form"

export default function SelectCat({category}: {category: CategoryT[]}){
    const {control , formState : {errors} } = useFormContext<ProductFormInput>()

    return (
        <>
        <Controller
        name="category" 
        control={control}
        render={({field})=> {              
            return (

            <Select
                onValueChange={field.onChange}
                value={field.value || ""}
            >
                <SelectTrigger>
                <SelectValue placeholder="انتخاب دسته بندی" />
                </SelectTrigger>

                <SelectContent>                 
                {category.map((cat)=> (
                    <SelectItem 
                    key={cat._id}
                    value={cat._id}>
                    {cat.name}                     
                    </SelectItem>
                ))}                   
                </SelectContent>
            </Select>
            )          
        }}
        />
        {errors?.category?.message && <p className="text-red-500 ms-2 text-[13px]">{errors.category.message}</p>}
        </>
    )
}