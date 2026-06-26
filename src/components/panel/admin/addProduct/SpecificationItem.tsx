import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,  
  TableCell,  
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { HiOutlineTrash } from "react-icons/hi2"
import { MdModeEdit } from "react-icons/md"

const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit Card",
  },
]

export function SpecificationItem() {
  return (
    <div className={"shadow rounded-md p-4"}>
        <Table>      
        <TableHeader>
            <TableRow>
            <TableHead className={"font-bold text-[22px]"}>{"عنوان"}</TableHead>
            <TableHead>
                <div className="ms-auto w-max">
                    <Button className={"mx-2"}>
                        <MdModeEdit className="size-4"/>
                    </Button>            
                    <Button variant="destructive">
                        <HiOutlineTrash className="size-5"/>
                    </Button>
                </div>
            </TableHead>                              
            </TableRow>
        </TableHeader>
        <TableBody className={"border"}>
            {invoices.map((invoice) => (
            <TableRow key={invoice.invoice}>
                <TableCell className="font-bold border">{invoice.invoice}</TableCell>            
                <TableCell className="text-right">{invoice.totalAmount}</TableCell>
            </TableRow>
            ))}
        </TableBody>      
        </Table>
    </div>
  )
}
