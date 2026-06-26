"use client";

import { Id } from "@/types/id";
import { ProductResponse, ProductT } from "@/types/product";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

async function fetchProduct(id: Id): Promise<ProductT>{
  const { data } = await axios.get<ProductResponse>(`/api/products/${id}`);

  return data.product;
}

export function useUniqeProduct({ id }: {id : Id}) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
    enabled: !!id,
    staleTime: 1000 * 60,
  });
}
