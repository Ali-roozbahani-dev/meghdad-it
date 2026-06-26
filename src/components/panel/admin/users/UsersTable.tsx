"use client"
import {
  Table,
  TableBody,  
  TableCell,  
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,  
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontalIcon } from "lucide-react"
import { DeleteDialog } from "./DeleteDialog"
import { EditeModal } from "./EditeModal"
import { UserClient } from "@/types"

export default function UsersTable({usersList}: {usersList: UserClient[]}){

    return (
      <div className="w-full overflow-x-auto">
      <Table className={"my-4 min-w-200"}>      
      <TableHeader>
        <TableRow>
          <TableHead>نام کاربری</TableHead>
          <TableHead>ایمیل</TableHead>
          <TableHead>نقش</TableHead>
          <TableHead>تاریخ ثبت نام</TableHead>
          <TableHead>عملیات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {usersList.map((user) => (
          <TableRow key={user._id}>
            <TableCell className={"flex-1"}>{user.userName}</TableCell>
            <TableCell className={"flex-1"}>{user.email}</TableCell>
            <TableCell className={"w-2/10"}>{user.role}</TableCell>
            <TableCell className={"w-2/10"}>{new Date(user.createdAt).toLocaleDateString("fa-IR")}</TableCell>
            <TableCell className={"w-1/20"}>
            <DropdownMenu >
              <DropdownMenuTrigger asChild>
                <Button disabled={user.role === "admin"} variant="ghost" size="icon" className="size-8">
                  <MoreHorizontalIcon />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className={" p-0"}>
                <EditeModal user={user}/>                
                <DropdownMenuSeparator className={"my-0"}/>
                <DeleteDialog id={user._id}/>                
              </DropdownMenuContent>
            </DropdownMenu>
          </TableCell>
          </TableRow>
        ))}
      </TableBody>      
    </Table>
    </div>
    )
}