"use client"

import { useState, useEffect, Suspense } from "react";

function Page() {
  const [customers, setCustomers] = useState<any[]>([]);

  useEffect(() => {
    async function fetchCustomers() {
      const response = await fetch("/api/v1/customers");
      const customers = await response.json();
      setCustomers(customers.items);
    }
    fetchCustomers();
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div>
        <h1>DESIG THIS</h1>
        <ul>
          {customers.map((customer: any) => (
            <li key={customer.id}>
              {customer.id}  -  {customer.name}  - {customer.email}  -  {customer.phone}  -  {customer.createdAt}
            </li>
          ))}
        </ul>
      </div>  </Suspense>
  )
}

export default Page;
