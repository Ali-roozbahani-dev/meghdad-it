import Products from "@/components/panel/admin/products/Products";
import { AiOutlineProduct } from "react-icons/ai";

export default function ProductsPage(){

    return (
        <>
        <h1 className="mt-6 mb-10 text-[25px] font-bold flex">
            <AiOutlineProduct className="me-2 text-[30px]"/>
            <span>محصولات</span>
        </h1>
        <Products />
        </>
    )
}