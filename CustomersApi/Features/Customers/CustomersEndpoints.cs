using CustomersApi.Features.Customers.CreateCustomer;
using CustomersApi.Features.Customers.DeleteCustomer;
using CustomersApi.Features.Customers.GetCustomerById;
using CustomersApi.Features.Customers.GetCustomers;
using CustomersApi.Features.Customers.UpdateCustomer;

namespace CustomersApi.Features.Customers;

public static class CustomersEndpoints
{
    public static IEndpointRouteBuilder MapCustomerEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/customers")
            .WithTags("Customers");

        group.MapGetCustomers();
        group.MapGetCustomerById();
        group.MapCreateCustomer();
        group.MapUpdateCustomer();
        group.MapDeleteCustomer();

        return app;
    }
}
