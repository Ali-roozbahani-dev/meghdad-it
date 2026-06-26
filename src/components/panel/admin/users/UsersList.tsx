"use client";
import { useAdminUsers } from "@/hooks/get/useAdminUsers";
import { PaginationUsers } from "./PaginationUsers";
import { useEffect, useState } from "react";
import { SearchUsers } from "./SearchUsers";
import UsersTable from "./UsersTable";
import { LoadingTable } from "./LoadingTable";

export function UsersList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data: users, isLoading, error } = useAdminUsers(page, search);

  useEffect(() => {
    if (users?.usersList.length === 0 && page > 1) {
      setPage((p) => p - 1);
    }
  }, [users]);

  if (isLoading) {
    return <LoadingTable />;
  }
  if (error || !users) return <div>Error loading users</div>;

  const totalPages = Math.ceil(users?.total / 8);

  return (
    <div className="w-full">
      <SearchUsers
        total={users.total}
        search={search}
        setSearch={setSearch}
        setPage={setPage}
      />
      <UsersTable usersList={users.usersList} />
      {totalPages > 1 && (
        <PaginationUsers
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
