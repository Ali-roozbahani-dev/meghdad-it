"use client"

import { ProductForm } from "@/components/panel/admin/addProduct/ProductForm";
import { useCategories } from "@/hooks/get/useCategories";
import { LoadingProductForm } from "./LoadingProductForm";


export default function AddProduct(){    
    const { data: catData, isPending : catPending, error : catError} = useCategories();   
    
    
    if (catPending) {
        return <LoadingProductForm />;
    }
    
    if (catError) {
        return <div>خطا در دریافت اطلاعات</div>;
    }
    
    const {categories} = catData;

    return (
               
        <ProductForm  categories={categories}/>
        
    )
}