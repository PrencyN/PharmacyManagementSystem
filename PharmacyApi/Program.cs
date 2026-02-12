using PharmacyApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Register MedicineService as Singleton
builder.Services.AddSingleton<IMedicineService, MedicineService>();

// FIXED: Complete CORS configuration
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        builder =>
        {
            builder.WithOrigins(
                    "http://localhost:5173",  // Vite default
                    "http://localhost:5174",  // Vite alternate
                    "http://localhost:3000",  // Create React App
                    "http://localhost:3001",  // Create React App alternate
                    "http://localhost:5000",  // Your API
                    "https://localhost:5001"  // Your API HTTPS
                )
                .AllowAnyMethod()     // Allow all HTTP methods (GET, POST, PUT, DELETE, etc.)
                .AllowAnyHeader()     // Allow all headers
                .AllowCredentials()   // Allow cookies/auth headers
                .SetIsOriginAllowed(origin => true) // Allow any origin in development
                .WithExposedHeaders("Content-Disposition"); // Expose headers if needed
        });
});

var app = builder.Build();

// Configure pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
    
    // Log CORS configuration
    Console.WriteLine("🚀 CORS configured for development");
    Console.WriteLine($"   Allowed Origins: http://localhost:5173, http://localhost:3000");
    Console.WriteLine($"   Data directory: {Path.Combine(Directory.GetCurrentDirectory(), "Data")}");
}

// IMPORTANT: Order matters! UseCors must be before other middleware
app.UseCors("AllowAll");

// Remove HTTPS redirection in development to avoid SSL issues
if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

app.UseAuthorization();
app.MapControllers();

// Create Data directory on startup
var dataDirectory = Path.Combine(Directory.GetCurrentDirectory(), "Data");
if (!Directory.Exists(dataDirectory))
{
    Directory.CreateDirectory(dataDirectory);
    Console.WriteLine($"📁 Created Data directory: {dataDirectory}");
}

app.Run();