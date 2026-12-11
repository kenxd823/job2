using CustomersApi.Models;
using CustomersApi.Repositories;

namespace CustomersApi.Features.Customers.UpdateCustomer;

public record UpdateCustomerRequest(
    string FirstName,
    string LastName,
    string PhoneNumber,
    string Address
);

public static class UpdateCustomerEndpoint
{
    public static IEndpointRouteBuilder MapUpdateCustomer(this IEndpointRouteBuilder group)
    {
        group.MapPut("/{id:guid}", (Guid id, UpdateCustomerRequest request, CustomerRepository repo) =>
        {
            var existing = repo.GetById(id);
            if (existing is null)
            {
                return Results.NotFound();
            }

            var updated = new Customer
            {
                Id = id,
                FirstName = request.FirstName,
                LastName = request.LastName,
                PhoneNumber = request.PhoneNumber,
                Address = request.Address,
            };

            repo.Update(id, updated);
            return Results.Ok(existing);
        })
        .WithName("UpdateCustomer");

        return group;
    }
}
