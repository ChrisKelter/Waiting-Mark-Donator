using System.IdentityModel.Tokens.Jwt;
using System.Reflection;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using WMD.Data;
using WMD.Filter;
using WMD.Hubs;
using WMD.Manager;
using WMD.Manager.Impl;
using WMD.Manager.Mock;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddScoped<IMobileManager, MobileManagerMock>();
builder.Services.AddScoped<ICancelManager, CancelManagerMock>();
builder.Services.AddScoped<IDonatorManager, DonatorManagerMock>();
builder.Services.AddScoped<ICategoryManager, CategoryManager>();
builder.Services.AddScoped<ITvManager, TvManagerMock>();
builder.Services.AddScoped<IAuthManager, AuthManager>();
builder.Services.AddSingleton<IKeyManager, KeyManager>();
builder.Services.AddScoped<IMailManager, MailManager>();
builder.Services.AddScoped<LoggingFilter>();

builder.Services.AddControllersWithViews(options =>
{
    options.Filters.Add<LoggingFilter>();
});

// add signalr
builder.Services.AddSignalR();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=wmd.db")
);
builder.Services.AddSwaggerGen(options =>
    {
        var jwtSecurityScheme = new OpenApiSecurityScheme
        {
            Scheme = "bearer",
            BearerFormat = "JWT",
            Name = "JWT Authentication",
            In = ParameterLocation.Header,
            Type = SecuritySchemeType.Http,

            Reference = new OpenApiReference
            {
                Id = JwtBearerDefaults.AuthenticationScheme,
                Type = ReferenceType.SecurityScheme
            }
        };

        options.AddSecurityDefinition(jwtSecurityScheme.Reference.Id, jwtSecurityScheme);

        options.AddSecurityRequirement(new OpenApiSecurityRequirement
        {
            { jwtSecurityScheme, Array.Empty<string>() }
        });

        var xmlFilename = $"{Assembly.GetExecutingAssembly().GetName().Name}.xml";
        options.IncludeXmlComments(Path.Combine(AppContext.BaseDirectory, xmlFilename));
    }
);

// add authentication with JWT
JwtSecurityTokenHandler.DefaultInboundClaimTypeMap.Clear();
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
        {
            var signingKey = new KeyManager(builder.Configuration).LoadPrivateKey().Result;
            var validAudiences = new List<string> { builder.Configuration["ValidAudience"] };
            var validIssuer = builder.Configuration["ValidIssuer"];
            options.TokenValidationParameters = new TokenValidationParameters
            {
                IssuerSigningKey = signingKey,
                RequireExpirationTime = false,
                ValidAudiences = validAudiences,
                ValidIssuer = validIssuer,
                NameClaimType = "sub",
                ValidateAudience = true,
                ValidateIssuer = true,
                ValidateIssuerSigningKey = true
            };
        }
    );

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    try
    {
        await DbInitializer.Initialize(scope.ServiceProvider);
    }
    catch (Exception e)
    {
        Console.WriteLine(e);
        throw;
    }
}

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();

// let the https be handled by a reverse proxy in production

if (app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
    app.UseSwagger();
    app.UseSwaggerUI();
    app.UseHttpsRedirection();
}

app.UseStaticFiles();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllerRoute(
    "default",
    "{controller}/{action=Index}/{id?}");

app.MapFallbackToFile("index.html");

// signalR endpoints
app.UseEndpoints(endpoints =>
{
    endpoints.MapControllers();
    endpoints.MapHub<TvHub>("/hub/tv");
    endpoints.MapHub<DonatorHub>("/hub/donator");
    endpoints.MapHub<MobileHub>("/hub/mobile");
});


app.Run();

// so we can used for testing
// Details see: https://docs.microsoft.com/en-us/aspnet/core/migration/50-to-60-samples?view=aspnetcore-6.0
namespace WMD
{
    public partial class Program
    {
    }
}