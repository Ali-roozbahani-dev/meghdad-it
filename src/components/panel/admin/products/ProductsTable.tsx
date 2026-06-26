"use client"

import {
  Table,
  TableBody,  
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import ProductRow from "./ProductRow"
import { ProductClientT} from "@/types";
import { Dispatch, SetStateAction } from "react";

interface PropsT{
  products: ProductClientT[];
  setSelectedProducts: Dispatch<SetStateAction<string[]>>; 
}

export function ProductsTable({products , setSelectedProducts}: PropsT) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead >نام محصول</TableHead>
          <TableHead >رنگ</TableHead>
          <TableHead >قیمت</TableHead>
          <TableHead >موجودی</TableHead>
          <TableHead >دسته بندی</TableHead>
          <TableHead >عملیات ها</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((pro)=>(
          <ProductRow 
          key={pro._id}
          product={pro} 
          setSelectedProducts={setSelectedProducts}         
          /> 

        ))}              
      </TableBody>
    </Table>
  )
}
