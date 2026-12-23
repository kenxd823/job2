using CustomersApi.Repositories;

namespace CustomersApi.Features.Orders.GetOrdersByCustomerId;

public static class GetOrdersByCustomerIdEndpoint
{
    public static IEndpointRouteBuilder MapGetOrdersByCustomerId(this IEndpointRouteBuilder group)
    {
        group.MapGet("/customer/{customerId:guid}", (Guid customerId, OrderRepository repo) =>
        {
            return Results.Ok(repo.GetByCustomerId(customerId));
        })
        .WithName("GetOrdersByCustomerId");

        return group;
    }
}
