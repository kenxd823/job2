var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/api/v1/hello", () => new {message = "Hello"});
app.MapPost("/api/v1/hello",(HelloRequest req)=> new {message = $"Hello {req.Who} "} );      
app.Run();
record HelloRequest(string Who);
