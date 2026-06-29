"use client";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { CategoryT } from "@/types";
import CategoryTable from "./CategoryTable";


export default function ShowCategories({ categories }: {categories: CategoryT[]}) {   

  const catLevel1 = categories.filter((cat)=> cat.path.length === 0)
  const catLevel2 = categories.filter((cat)=> cat.path.length === 1)
  const catLevel3 = categories.filter((cat)=> cat.path.length === 2)
  const catLevel4 = categories.filter((cat)=> cat.path.length === 3)


  return (    
    <Card className={"max-w-8xl mx-auto"}>
      {categories.length === 0 &&
        <h1 className="font-bold text-[25px] text-center">دسته بندی ثبت شده ای وجود ندارد .</h1> }
      {categories.length > 0 &&
      <>
      <CardHeader>
        <CardTitle className={"font-bold text-[18px]"}>لیست دسته‌بندی‌ها</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-wrap">
        <CategoryTable level={1} categories={catLevel1}/>
        <CategoryTable level={2} categories={catLevel2}/>
        <CategoryTable level={3} categories={catLevel3}/>
        <CategoryTable level={4} categories={catLevel4}/>        
      </CardContent>
      </>
      }
    </Card>
    
  );
}