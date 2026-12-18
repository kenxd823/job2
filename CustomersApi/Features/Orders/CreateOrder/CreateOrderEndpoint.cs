using CustomersApi.Repositories;

namespace CustomersApi.Features.Orders.CreateOrder;

public record CreateOrderRequest(Guid CustomerId);

public static class CreateOrderEndpoint
{
    public static IEndpointRouteBuilder MapCreateOrder(this IEndpointRouteBuilder group)
    {
        group.MapPost("/", (CreateOrderRequest request, CustomerRepository customerRepo, OrderRepository orderRepo) =>
        {
            var customer = customerRepo.GetById(request.CustomerId);
            if (customer is null)
            {
                return Results.NotFound(new { message = "Customer not found" });
            }

            orderRepo.Create(request.CustomerId);
            return Results.Created($"/api/v1/orders/customer/{request.CustomerId}", new
            {
                message = "Order created",
                customerId = request.CustomerId,
            });
        })
        .WithName("CreateOrder");

        return group;
    }
}
