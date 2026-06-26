"use client"

import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Dispatch, SetStateAction } from "react";

interface Tprops{
    rangePrice: number[];
    setRangePrice: Dispatch<SetStateAction<number[]>>;
}

export default function PriceFilterInp({rangePrice , setRangePrice}: Tprops){
        

    return (
        <div className="space-y-6 py-4">
            <Slider
            value={rangePrice}
            min={0}
            max={1000000000} 
            step={1000}           
            minStepsBetweenThumbs={1}
            onValueChange={(values) => {
                if (values[1] - values[0] < 1) return;
                setRangePrice(values);
            }}
            />

            <div className="grid grid-cols-2 gap-4">
            <div className="rounded-md border p-3">
                <div className="mb-1">حداقل</div>
                <div className="flex items-center">
                    <Input
                    type="text"
                    inputMode="numeric"
                    value={Number(rangePrice[0]).toLocaleString()}
                    onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");
                        const number = Math.min(
                            Number(value) || 0,
                            1000000000
                        );

                        setRangePrice((p) => [
                        number,
                        p[1],
                        ]);
                    }}
                    /> 
                    <span className=" ms-1.5">تومان</span>  
                </div>
            </div>

            <div className="rounded-md border p-3 text-center">
                <div className="mb-1">حداکثر</div>
                <div className="flex items-center">
                    <Input
                    type="text"
                    pattern="[0-9]*"
                    value={Number(rangePrice[1]).toLocaleString()}
                    onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");
                        const number = Math.min(
                            Number(value) || 0,
                            1000000000
                        );

                        setRangePrice((p) => [
                        p[0],
                        number,
                        ]);
                    }}
                    /> 
                    <span className=" ms-1.5">تومان</span>  
                </div>
            </div>
            </div>            
        </div>
    )
}