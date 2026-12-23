using CustomersApi.Data;
using CustomersApi.Models;

namespace CustomersApi.Repositories;

public class OrderRepository
{
    private readonly AppDbContext _db;

    public OrderRepository(AppDbContext db)
    {
        _db = db;
    }

    public void Create(Guid customerId)
    {
        var order = new Order
        {
            Id = Guid.NewGuid(),
            OrderDate = DateTime.UtcNow,
            CustomerId = customerId,
        };

        _db.Orders.Add(order);
        _db.SaveChanges();
    }

    public List<Order> GetAll()
    {
        return _db.Orders.ToList();
    }

    public List<Order> GetByCustomerId(Guid customerId)
    {
        return _db.Orders
            .Where(o => o.CustomerId == customerId)
            .ToList();
    }
}
