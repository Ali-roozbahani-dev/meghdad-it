"use client";

import { AdminUsersList } from "@/types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

async function fetchUsers(
  page: number,
  search: string,
): Promise<AdminUsersList> {
  const res = await axios.get<AdminUsersList>(
    `/api/users?page=${page}&search=${search}`,
  );
  return res.data;
}

export function useAdminUsers(page: number, search: string) {
  return useQuery({
    queryKey: ["admin-users", page, search],
    queryFn: () => fetchUsers(page, search),
    placeholderData: (previousData) => previousData,
    staleTime: 0,
  });
}
