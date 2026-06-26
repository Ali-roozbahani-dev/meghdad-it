"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCategories } from "@/hooks/get/useCategories";
import { Dispatch, SetStateAction } from "react";

interface PropsT{
  selectedCategory: string;
  setSelectedCategory: Dispatch<SetStateAction<string>>;  
}

export default function CategoryFilter({selectedCategory , setSelectedCategory}: PropsT) {  
  const {data , isLoading , error} = useCategories()
  
  if(isLoading){
    return null
  }
  if(error || !data){
    return null
  }

  const {categories} = data;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium mb-1 block">
        دسته‌بندی
      </label>

      <Select
        value={selectedCategory}
        onValueChange={setSelectedCategory}
      >
        <SelectTrigger>
          <SelectValue placeholder="انتخاب دسته‌بندی" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">
            همه دسته‌ها
          </SelectItem>

          {categories.map((cat) => (
            <SelectItem
              key={cat._id}
              value={cat._id}
            >
              {"—".repeat(cat.path?.length || 0)}
              {" "}
              {cat.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}