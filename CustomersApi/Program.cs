using CustomersApi.Features.Customers;
using CustomersApi.Repositories;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddSingleton<CustomerRepository>();

var app = builder.Build();

app.MapOpenApi();
app.MapScalarApiReference();

app.MapCustomerEndpoints();

app.Run();
