using CustomersApi.Models;

namespace CustomersApi.Repositories;

public class CustomerRepository
{
    public List<Customer> Customers { get; } = [];

    public void Add(Customer customer)
    {
        Customers.Add(customer);
    }

    public List<Customer> GetAll()
    {
        return Customers;
    }

    public Customer? GetById(Guid id)
    {
        return Customers.FirstOrDefault(c => c.Id == id);
    }

    public void Update(Guid id, Customer updatedCustomer)
    {
        var existing = GetById(id);
        if (existing is null)
        {
            return;
        }

        existing.FirstName = updatedCustomer.FirstName;
        existing.LastName = updatedCustomer.LastName;
        existing.PhoneNumber = updatedCustomer.PhoneNumber;
        existing.Address = updatedCustomer.Address;
    }

    public void Delete(Customer customer)
    {
        Customers.Remove(customer);
    }
}
