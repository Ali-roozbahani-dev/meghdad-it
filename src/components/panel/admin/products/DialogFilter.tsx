"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IoFilterSharp } from "react-icons/io5";
import PriceFilterInp from "./PriceFilterInp";
import CategoryFilter from "./CategoryFilter";
import { Dispatch, SetStateAction, useState } from "react";

interface PropsT{
  setCategory: Dispatch<SetStateAction<string>>;
  setPrice: Dispatch<SetStateAction<number[]>>;
  price: number[];
  category: string;
  setPage: Dispatch<SetStateAction<number>>;
}

export function DialogFilter({setCategory, setPrice , price , category , setPage}: PropsT) {  
  const [rangePrice , setRangePrice] = useState(price);
  const [selectedCategory , setSelectedCategory] = useState(category); 
  
  const applyFilter = ()=>{
    setPrice(rangePrice)
    setCategory(selectedCategory)
    setPage(1)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">
            <IoFilterSharp />
            فیلترها
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
            <DialogTitle className={"font-bold text-[20px]"}>فیلترها</DialogTitle>
        </DialogHeader>

        <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}      
        />

        <PriceFilterInp
        rangePrice={rangePrice}
        setRangePrice={setRangePrice}        
        />
      <DialogClose asChild>
        <Button onClick={applyFilter}>
          اعمال فیلتر
        </Button>
      </DialogClose>
      </DialogContent>
    </Dialog>
  );
}