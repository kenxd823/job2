using CustomersApi.Repositories;

namespace CustomersApi.Features.Customers.GetCustomers;

public static class GetCustomersEndpoint
{
    public static IEndpointRouteBuilder MapGetCustomers(this IEndpointRouteBuilder group)
    {
        group.MapGet("/", (Repository repo) =>
        {
            return Results.Ok(repo.GetAll());
        })
        .WithName("GetCustomers");

        return group;
    }
}
