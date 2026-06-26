"use client"

import { CategoryT } from "@/types";
import SelectCat from "./SelectCat";

export default function CategorySelects({categories}: {categories: CategoryT[]}){       

const filteredCat = categories.filter((cat)=> cat.path.length === 3 || cat.path.length === 2 || cat.path.length === 1)
        

    return (
        <div className="flex">
            <SelectCat category={filteredCat}/>                
        </div>
    )
}