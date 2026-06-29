"use client";
import { useCategories } from "@/hooks/get/useCategories";
import AddCategory from "./AddCategory";
import ShowCategories from "./ShowCategories";
import { CategoriesLoading } from "./CategoriesLoading";

export default function Categories() {
  const { data, isLoading, error } = useCategories();

  if (isLoading) {
    return <CategoriesLoading />;
  }

  if (error) {
    return <div>خطا در دریافت اطلاعات</div>;
  }

  const categories = data?.categories || [];
  

  return (
    <>      
      <AddCategory
        categories={categories}        
      />
      <ShowCategories
        categories={categories}           
      />
    </>
  );
}
