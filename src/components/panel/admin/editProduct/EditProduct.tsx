"use client"

import { ProductForm } from "@/components/panel/admin/addProduct/ProductForm";
import { useCategories } from "@/hooks/get/useCategories";
import { useUniqeProduct } from "@/hooks/get/useUniqeProduct";
import { LoadingProductForm } from "../addProduct/LoadingProductForm";
import { Id } from "@/types";

export default function EditProduct({productId}: {productId: Id}){
    const { data : product, isPending : proPemding, error : proError} = useUniqeProduct({id: productId});
    const { data: catData, isPending : catPending, error : catError} = useCategories();   
    
    
    if (proPemding || catPending) {
        return <LoadingProductForm />;
    }
    
    if (proError || catError) {
        return <div>خطا در دریافت اطلاعات</div>;
    }
    
    const {categories} = catData;

    return (               
        <ProductForm initialData={product} categories={categories}/>        
    )
}