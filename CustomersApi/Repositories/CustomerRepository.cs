using CustomersApi.Data;
using CustomersApi.Models;

namespace CustomersApi.Repositories;

public class CustomerRepository
{
    private readonly AppDbContext _db;

    public CustomerRepository(AppDbContext db)
    {
        _db = db;
    }

    public void Add(Customer customer)
    {
        _db.Customers.Add(customer);
        _db.SaveChanges();
    }

    public List<Customer> GetAll()
    {
        return _db.Customers.ToList();
    }

    public Customer? GetById(Guid id)
    {
        return _db.Customers.Find(id);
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

        _db.Customers.Update(existing);
        _db.SaveChanges();
    }

    public void Delete(Customer customer)
    {
        _db.Customers.Remove(customer);
        _db.SaveChanges();
    }
}
