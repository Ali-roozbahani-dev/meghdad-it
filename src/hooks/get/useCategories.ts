"use client";

import { CategoriesResponse } from "@/types/category";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

async function fetchCategories(): Promise<CategoriesResponse> {
  const res = await axios.get<CategoriesResponse>(`/api/products/categories`);
  return res.data;
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60,
  });
}
