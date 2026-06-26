import Categories from "@/components/panel/admin/categories/Categories";
import { BsDiagram3 } from "react-icons/bs";


export default function CategoriesPage(){

    return (
        <>
        <h1 className="mt-6 mb-10 text-[25px] font-bold flex">
            <BsDiagram3 className="me-2.5 text-[30px]"/>           
            <span>دسته بندی ها</span>
        </h1>
        <Categories />        
        </>

    )
}

