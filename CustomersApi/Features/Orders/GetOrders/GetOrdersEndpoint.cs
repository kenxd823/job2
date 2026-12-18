using CustomersApi.Repositories;

namespace CustomersApi.Features.Orders.GetOrders;

public static class GetOrdersEndpoint
{
    public static IEndpointRouteBuilder MapGetOrders(this IEndpointRouteBuilder group)
    {
        group.MapGet("/", (OrderRepository repo) =>
        {
            return Results.Ok(repo.GetAll());
        })
        .WithName("GetOrders");

        return group;
    }
}
