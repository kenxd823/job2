var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors();

var customers = new List<Customer>
{
    new(1, "Somchai Jaidee", "somchai@example.com", "081-234-5678", "2026-01-15T09:00:00Z"),
    new(2, "Suda Rakdee", "suda@example.com", "082-345-6789", "2026-02-03T10:30:00Z"),
    new(3, "Anan Sukjai", "anan@example.com", "083-456-7890", "2026-03-21T14:15:00Z"),
    new(4, "Malee Wongsa", "malee@example.com", "084-567-8901", "2026-04-08T08:45:00Z"),
    new(5, "Prasert Boonmee", "prasert@example.com", "085-678-9012", "2026-05-30T16:20:00Z"),
};

app.MapGet("/api/v1/hello", () => new { message = "Hello" });
app.MapPost("/api/v1/hello", (HelloRequest req) => new { message = $"Hello {req.Who}" });

app.MapGet("/api/v1/customers", (string? search, int? page, int? pageSize) =>
{
    var term = search?.Trim().ToLowerInvariant() ?? "";
    var currentPage = page is > 0 ? page.Value : 1;
    var currentPageSize = Math.Min(pageSize is > 0 ? pageSize.Value : 10, 100);

    var filtered = string.IsNullOrEmpty(term)
        ? customers
        : customers.Where(c =>
            c.Name.Contains(term, StringComparison.OrdinalIgnoreCase) ||
            c.Email.Contains(term, StringComparison.OrdinalIgnoreCase)).ToList();

    var items = filtered
        .Skip((currentPage - 1) * currentPageSize)
        .Take(currentPageSize)
        .ToList();

    var total = filtered.Count;
    var totalPages = (int)Math.Ceiling((double)total / currentPageSize);

    return Results.Ok(new
    {
        items,
        page = currentPage,
        pageSize = currentPageSize,
        total,
        totalPages,
    });
});

app.Run();

record HelloRequest(string Who);
record Customer(int Id, string Name, string Email, string Phone, string CreatedAt);
