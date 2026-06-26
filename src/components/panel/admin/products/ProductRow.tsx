"use client"

import {TableCell,TableRow,} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"
import ColorSelect from "./ColorSelect"
import { Dispatch, SetStateAction, useState } from "react"
import ActionBtn from "./ActionBtn"
import { ProductClientT} from "@/types"

interface PropsT{
  product: ProductClientT;
  setSelectedProducts: Dispatch<SetStateAction<string[]>>; 
}


export default function ProductRow({product , setSelectedProducts}: PropsT){
  const {title , model , category , images , colors} = product;   
  const [selectedColor , setSelectedColor] = useState(colors[0])
  
  const toggleProduct = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

    return (
        <TableRow className={"h-40"}>
          <TableCell >
            <div className="flex items-center w-full overflow-hidden">
                <Checkbox 
                className={"inline-block me-3 w-5 h-5"}
                onCheckedChange={()=> toggleProduct(product._id)}
                />
                <Image 
                src={images[0].url} 
                alt="تصویر محصول" 
                width={100} 
                height={100} 
                className="me-3 h-auto"/>
                <div>
                  <span className="block text-[14px]">{title}</span>
                  <span className="text-[#787878] text-[13px]">{model}</span>
                </div>
            </div>
          </TableCell>
          <TableCell className={"w-40"}>
            <ColorSelect 
            colors={colors} 
            selectedColor={selectedColor} 
            setSelectedColor={setSelectedColor} 
            />
          </TableCell>
          <TableCell className={"w-40"}>{selectedColor.price.toLocaleString()} <span>تومان</span></TableCell>
          <TableCell className={"w-40"}>{selectedColor.stock}</TableCell>
          <TableCell className={"w-50"}>
            <div className="w-50 px-1 overflow-hidden">
              {category.path.map((cat)=> (
                <span key={cat._id} className="block">{cat.name} / </span>               
              ))}
              <span>{category.name}</span>
            </div>
          </TableCell>
          <TableCell className="w-8 text-right">
            <ActionBtn 
            productId={product._id}
            setSelectedProducts={setSelectedProducts}
            />
          </TableCell>
        </TableRow> 
    )
}