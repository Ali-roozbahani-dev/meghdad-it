"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CategoryT } from "@/types";


export default function ShowCategories({ categories }: {categories: CategoryT[]}) {   


  return (    
    <Card className={"max-w-4xl mx-auto"}>
      {categories.length === 0 &&
        <h1 className="font-bold text-[25px] text-center">دسته بندی ثبت شده ای وجود ندارد .</h1> }
      {categories.length > 0 &&
      <>
      <CardHeader>
        <CardTitle className={"font-bold text-[18px]"}>لیست دسته‌بندی‌ها</CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>نام</TableHead>
              <TableHead>سطح</TableHead>  
              <TableHead>اسلاگ</TableHead>              
              <TableHead className="text-right">
                عملیات
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {categories.map((cat) => {                

              return (
                <TableRow key={cat._id}>
                  <TableCell >
                    <div className="font-medium">                        
                      {cat.name}
                    </div>
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {cat.path.length + 1}
                  </TableCell> 

                  <TableCell className="text-muted-foreground">
                    {cat.slug}
                  </TableCell>             


                  <TableCell className="w-30 text-right space-x-2">
                    <Button size="sm" variant="outline">
                      ویرایش
                    </Button>
                    <Button size="sm" variant="destructive">
                      حذف
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
      </>
      }
    </Card>
    
  );
}