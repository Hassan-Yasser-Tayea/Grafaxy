var builder = WebApplication.CreateBuilder(args);

// ✅ Get connection string from appsettings.json
string connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// ✅ Register BLL services with DI
builder.Services.AddScoped<BLL.UserService>(_ => new BLL.UserService(connectionString));
builder.Services.AddScoped<BLL.UserSubscriptionService>(_ => new BLL.UserSubscriptionService(connectionString));
builder.Services.AddScoped<BLL.CategoryService>(_ => new BLL.CategoryService(connectionString));
builder.Services.AddScoped<BLL.SubscriptionPlanService>(_ => new BLL.SubscriptionPlanService(connectionString));
builder.Services.AddScoped<BLL.RequestService>(_ => new BLL.RequestService(connectionString));

// ✅ Configure CORS to allow all origins and methods
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()    // ✅ Allow requests from any domain
              .AllowAnyHeader()    // ✅ Allow any headers (e.g., Authorization, Content-Type)
              .AllowAnyMethod();   // ✅ Allow all HTTP methods (GET, POST, PUT, DELETE, etc.)
    });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// ✅ Enable Swagger only in Development
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// ✅ Redirect HTTP to HTTPS
app.UseHttpsRedirection();

// ✅ Enable routing before CORS
app.UseRouting();

// ✅ Enable CORS globally (must be between routing and endpoints)
app.UseCors("AllowAll");

app.UseAuthorization();

// ✅ Map controller routes
app.MapControllers();

app.Run();
