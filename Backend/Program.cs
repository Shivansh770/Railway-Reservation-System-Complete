using Microsoft.EntityFrameworkCore;
using TrainC1.Context;
using TrainC1.Interfaces;
using TrainC1.Repository;
using TrainC1.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddDbContext<DBContext>(opt => opt.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
builder.Services.AddScoped<ITrain, TrainRepo>();
builder.Services.AddScoped<TrainServices, TrainServices>();
builder.Services.AddScoped<IUser, UserRepo>();
builder.Services.AddScoped<UserServices, UserServices>();
builder.Services.AddScoped<ITiers, TierRepo>();
builder.Services.AddScoped<TierServices, TierServices>();
builder.Services.AddScoped<BookingRepo, BookingRepo>();
builder.Services.AddScoped<BookingServices, BookingServices>();
builder.Services.AddScoped<IPassenger, PassengerRepo>();
builder.Services.AddScoped<PassengersServices, PassengersServices>(); // Correct registration


// Add CORS policy named "AllowSpecificOrigins"
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowSpecificOrigins",
        builder => builder
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader());
});
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseRouting();

// Apply CORS policy globally
app.UseCors("AllowSpecificOrigins");

app.UseAuthorization();

app.MapControllers();

app.Run();
