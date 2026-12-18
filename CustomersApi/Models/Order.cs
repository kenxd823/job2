using System.Text.Json.Serialization;

namespace CustomersApi.Models;

public class Order
{
    public Guid Id { get; set; }
    public DateTime OrderDate { get; set; }
    public Guid CustomerId { get; set; }

    [JsonIgnore]
    public Customer? Customer { get; set; }
}
