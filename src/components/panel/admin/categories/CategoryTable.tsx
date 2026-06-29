import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { CategoryT } from "@/types";
import { number } from "zod";
import { CategoryEditForm } from "./CategoryEditForm";

interface Tprops{
    categories: CategoryT[];
    level: number;
}

export default function CategoryTable({categories , level}: Tprops){

    return (
        <div className="w-full my-5">
        <h1 className="font-semibold text-[18px] text-[#6e6e6e] py-2">سطح {level}</h1>
        <Table className="border">
          <TableHeader>
            <TableRow className="bg-[#eaeaea] hover:bg-[#eaeaea]">
              <TableHead>نام</TableHead>                
              <TableHead>اسلاگ</TableHead>              
              <TableHead className="text-right">
                عملیات
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {categories.map((cat) => {                

              return (
                <TableRow key={cat._id}>
                  <TableCell >
                    <div className="font-medium">                        
                      {cat.name}
                    </div>
                  </TableCell>
                  
                  <TableCell className="text-muted-foreground">
                    {cat.slug}
                  </TableCell>             


                  <TableCell className="w-20 text-right space-x-2">
                    <CategoryEditForm id={cat._id} name={cat.name} slug={cat.slug}/>                     
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        </div>
    )
}