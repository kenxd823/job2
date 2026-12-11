using CustomersApi.Models;
using CustomersApi.Repositories;

namespace CustomersApi.Features.Customers.CreateCustomer;

public record CreateCustomerRequest(
    string FirstName,
    string LastName,
    string PhoneNumber,
    string Address
);

public static class CreateCustomerEndpoint
{
    public static IEndpointRouteBuilder MapCreateCustomer(this IEndpointRouteBuilder group)
    {
        group.MapPost("/", (CreateCustomerRequest request, CustomerRepository repo) =>
        {
            var customer = new Customer
            {
                Id = Guid.NewGuid(),
                FirstName = request.FirstName,
                LastName = request.LastName,
                PhoneNumber = request.PhoneNumber,
                Address = request.Address,
            };

            repo.Add(customer);
            return Results.Created($"/api/v1/customers/{customer.Id}", customer);
        })
        .WithName("CreateCustomer");

        return group;
    }
}
