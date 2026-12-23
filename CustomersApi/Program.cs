using CustomersApi.Data;
using CustomersApi.Features.Customers;
using CustomersApi.Features.Orders;
using CustomersApi.Repositories;
using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<CustomerRepository>();
builder.Services.AddScoped<OrderRepository>();

var app = builder.Build();

app.MapOpenApi();
app.MapScalarApiReference();

app.MapCustomerEndpoints();
app.MapOrderEndpoints();

app.Run();
