using CustomersApi.Features.Orders.CreateOrder;
using CustomersApi.Features.Orders.GetOrders;
using CustomersApi.Features.Orders.GetOrdersByCustomerId;

namespace CustomersApi.Features.Orders;

public static class OrdersEndpoints
{
    public static IEndpointRouteBuilder MapOrderEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/orders")
            .WithTags("Orders");

        group.MapGetOrders();
        group.MapGetOrdersByCustomerId();
        group.MapCreateOrder();

        return app;
    }
}
