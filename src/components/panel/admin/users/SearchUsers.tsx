"use client"
import { Search } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ChangeEvent, Dispatch, SetStateAction } from "react";

interface Tprops{
  setSearch: Dispatch<SetStateAction<string>>; 
  setPage: Dispatch<SetStateAction<number>>; 
  search: string; 
  total: number;
}

export function SearchUsers({setSearch , setPage , search , total}: Tprops) {

  const changeHandler = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>)=>{
    
    setSearch(e.target.value)
    setPage(1)
  }
  
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput placeholder="نام کاربری یا ایمیل ..." value={search} onChange={changeHandler}/>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      {search.length != 0 && <InputGroupAddon align="inline-end">{total} results</InputGroupAddon>}
    </InputGroup>
  )
}
