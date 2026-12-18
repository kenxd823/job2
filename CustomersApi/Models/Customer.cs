using System.Text.Json.Serialization;

namespace CustomersApi.Models;

public class Customer
{
    public Guid Id { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;

    [JsonIgnore]
    public List<Order> Orders { get; set; } = [];
}
