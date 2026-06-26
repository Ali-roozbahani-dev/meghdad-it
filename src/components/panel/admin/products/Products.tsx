"use client";
import { useAdminProducts } from "@/hooks/get/useAdminProducts";
import { ProductPagination } from "./ProductPagination";
import { ProductsTable } from "./ProductsTable";
import { SearchProducts } from "./SearchProducts";
import { useEffect, useState } from "react";
import { ProductLoading } from "./ProductLoading";

export default function Products() {
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState([0, 1000000000]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data, isPending, error } = useAdminProducts({
    page,
    search: debouncedSearch,
    category,
    price,
  });
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      if (page != 1) setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  if (isPending) {
    return <ProductLoading />;
  }

  if (error) {
    return <div>خطا در دریافت اطلاعات</div>;
  }

  const { products, pagination } = data;

  return (
    <>      
      <div>
        <SearchProducts
          setSearch={setSearch}
          search={search}
          total={pagination.totalProducts}
          selectedProducts={selectedProducts}
          price={price}
          category={category}
          setSelectedProducts={setSelectedProducts}
          setCategory={setCategory}
          setPrice={setPrice}
          setPage={setPage}
        />
        <ProductsTable
          products={products}
          setSelectedProducts={setSelectedProducts}
        />
        {pagination.totalPages > 1 && (
          <ProductPagination
            page={page}
            setPage={setPage}
            totalPages={pagination.totalPages}
          />
        )}
      </div>
    </>
  );
}
