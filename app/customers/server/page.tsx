import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

async function getCustomers() {
    const response = await fetch("http://localhost:5214/api/v1/customers");
    const customers = await response.json();
    return customers;
}
async function Page() {
  const customers = await getCustomers();
  return (
   <Table>
  <TableCaption>ลูกค้า.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">id</TableHead>
      <TableHead>Name</TableHead>
      <TableHead>email</TableHead>
      <TableHead>Phone</TableHead>
      <TableHead className="text-right">Created At</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
  {customers.items.map((customer: any) => (
    <TableRow key={customer.id}>
      <TableCell className="font-medium">{customer.id}</TableCell>
      <TableCell>{customer.name}</TableCell>
      <TableCell>{customer.email}</TableCell>
      <TableCell>{customer.phone}</TableCell>
      <TableCell className="text-right">{customer.createdAt}</TableCell>
    </TableRow>
  ))}
</TableBody>
</Table>
  )
}
export default Page;
