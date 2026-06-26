"use client"
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,  
} from "@/components/ui/pagination"
import { Dispatch, SetStateAction } from "react";

interface Tprops{ 
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  totalPages: number;  
}


export function PaginationUsers({ page, setPage, totalPages }: Tprops) {
  let pages: number[] = [];

  if (totalPages <= 3) {
    pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  } else if (page <= 2) {
    pages = [1, 2, 3];
  } else if (page >= totalPages - 1) {
    pages = [totalPages - 2, totalPages - 1, totalPages];
  } else {
    pages = [page - 1, page, page + 1];
  }

  return (
    <Pagination className="mb-10">
      <PaginationContent>
        <PaginationItem>
          <Button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            قبلی
          </Button>
        </PaginationItem>

        {pages[0] > 1 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        {pages.map((pageNumber) => (
          <PaginationItem key={pageNumber}>
            <button
              className={`px-3 py-1 rounded ${
                page === pageNumber ? "bg-black text-white" : ""
              }`}
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          </PaginationItem>
        ))}

        {pages[pages.length - 1] < totalPages && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        <PaginationItem>
          <Button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            بعدی
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

