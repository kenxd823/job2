using CustomersApi.Repositories;

namespace CustomersApi.Features.Customers.GetCustomerById;

public static class GetCustomerByIdEndpoint
{
    public static IEndpointRouteBuilder MapGetCustomerById(this IEndpointRouteBuilder group)
    {
        group.MapGet("/{id:guid}", (Guid id, Repository repo) =>
        {
            var customer = repo.GetById(id);
            return customer is null ? Results.NotFound() : Results.Ok(customer);
        })
        .WithName("GetCustomerById");

        return group;
    }
}
