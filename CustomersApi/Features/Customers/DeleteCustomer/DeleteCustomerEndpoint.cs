using CustomersApi.Repositories;

namespace CustomersApi.Features.Customers.DeleteCustomer;

public static class DeleteCustomerEndpoint
{
    public static IEndpointRouteBuilder MapDeleteCustomer(this IEndpointRouteBuilder group)
    {
        group.MapDelete("/{id:guid}", (Guid id, CustomerRepository repo) =>
        {
            var existing = repo.GetById(id);
            if (existing is null)
            {
                return Results.NotFound();
            }

            repo.Delete(existing);
            return Results.NoContent();
        })
        .WithName("DeleteCustomer");

        return group;
    }
}
