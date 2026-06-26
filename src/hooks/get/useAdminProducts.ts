"use client"
import { AdminProductList } from "@/types/product"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"

async function fetchProducts(page:number,search:string,category:string,price:number[]): Promise<AdminProductList>{
    const res = await axios.get<AdminProductList>(`/api/products` , {
        params: {
            page,
            search : search || undefined,
            category : category,
            minPrice : price[0],
            maxPrice : price[1],
        }
    })
    return res.data
}

interface QueryParamsProducts{
    page: number ;
    search:string ;
    category:string ;
    price: number[];
}

export function useAdminProducts({page , search , category, price }: QueryParamsProducts){
    return useQuery({
        queryKey: ["adminProducts" , page , search , category, price],
        queryFn: ()=> fetchProducts(page , search , category, price),
        placeholderData: (previousData) => previousData,
        staleTime: 1000 * 60
    })
}