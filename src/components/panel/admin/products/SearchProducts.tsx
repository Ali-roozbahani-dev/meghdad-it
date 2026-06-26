"use client"
import { Search } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { DialogFilter } from "./DialogFilter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import axios from "axios";
import { DeleteDialog } from "./DeleteDialog";
import { Dispatch, SetStateAction } from "react";

interface PropsT{
  selectedProducts: string[];
  setSelectedProducts: Dispatch<SetStateAction<string[]>>;
  total: number;
  search: string;
  setSearch:Dispatch<SetStateAction<string>>;
  price: number[];
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
  setPrice: Dispatch<SetStateAction<number[]>>;
  setPage: Dispatch<SetStateAction<number>>;

}

export function SearchProducts({
  selectedProducts ,   
  setSelectedProducts , 
  total , 
  search , 
  setSearch,
  price,
  category,
  setCategory,
  setPrice,
  setPage
}: PropsT) {

  const queryClient = useQueryClient()


    const delManyProductMutation = useMutation({
        mutationFn: async (products: string[])=> (
          await axios.delete("/api/products/bulk-delete", {
                        data: { ids: products }
                      })
        ),
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey: ["adminProducts"]
            })
            setSelectedProducts([])
            toast.success("محصولات حذف شدند")
        },
        onError: ()=> {
            toast.error("خطایی رخ داد")            
        }
    })


  return (
    <div className="flex justify-between items-center mb-7">
      <InputGroup className="max-w-xs">
        <InputGroupInput
        value={search}
        onChange={(e) => setSearch(e.target.value)} 
        placeholder="Search..."
        />
        <InputGroupAddon >
          <Search />
        </InputGroupAddon>
        {search.trim().length > 0 &&
        <InputGroupAddon 
        align="inline-end">
          {total} مورد یافت شد
        </InputGroupAddon>
        }
      </InputGroup>
      <div className="flex items-center">
        <DeleteDialog
        disabledStatus={selectedProducts.length === 0}
        className={"w-max me-2 justify-start"}
        message={"محصولات انتخاب شده حذف شوند ؟"} 
        delMutation={delManyProductMutation}
        payload={selectedProducts}
        />    
        <DialogFilter 
        price={price}
        category={category}
        setCategory={setCategory}
        setPrice={setPrice}        
        setPage={setPage}        
        />   
      </div>
    </div>
  )
}
