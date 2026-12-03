async function getCustomers() {
    const response = await fetch("http://localhost:3000/api/v1/customers");
    const customers = await response.json();
    return customers;
}
async function Page() {
  const customers = await getCustomers();
  return (
    <div>
      <h1>Customers</h1>
      <p>This is the customers page.</p>
      <ul>
        {customers.items.map((customer: any) => (
          <li key={customer.id}>
            {customer.id}  -  {customer.name}  - {customer.email}  -  {customer.phone}  -  {customer.createdAt} 
          </li>
        ))}
      </ul>
    </div>  
  )
}

export default Page;
