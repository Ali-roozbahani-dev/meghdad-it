"use client"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductColor } from "@/types";
import { Dispatch, SetStateAction } from "react";

interface PropsT{
    colors: ProductColor[]; 
    selectedColor: ProductColor; 
    setSelectedColor: Dispatch<SetStateAction<ProductColor>>;
}

export default function ColorSelect({colors , selectedColor , setSelectedColor}: PropsT){   
    

    return (
        <div className="flex items-center">
        <Select
        value={selectedColor._id}
        onValueChange={(value) => {
            const color = colors.find((item) => item._id === value)
            color && 
            setSelectedColor(color)
        }}
        >
            <SelectTrigger>
            <SelectValue placeholder="انتخاب رنگ" />
            </SelectTrigger>

            <SelectContent>             
            {colors.map((item)=> (
                <SelectItem 
                key={item._id}
                value={item._id}>
                {item.colorName}                 
                </SelectItem>
            ))}                   
            </SelectContent>
        </Select>
        <div
        style={{ backgroundColor: selectedColor?.hex }} 
        className={`w-5 h-5 ms-2 border rounded-xs`}></div>
        </div>
)
}