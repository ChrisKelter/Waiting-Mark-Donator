using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using WMD.Filter;
using WMD.Hubs;
using WMD.Manager;
using WMD.Manager.Mock;

var builder = WebApplication.CreateBuilder(args);

/*
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", builder => builder
        .WithOrigins("http://localhost:4200") // the Angular app url
        .AllowAnyMethod()
        .AllowAnyHeader()
        .AllowCredentials());
});*/


// Add services to the container.
builder.Services.AddScoped<IMobileManager, MobileManagerMock>();
builder.Services.AddScoped<ICancelManager, CancelManagerMock>();
builder.Services.AddScoped<IDonatorManager, DonatorManagerMock>();
builder.Services.AddScoped<ICategoryManager, CategoryManagerMock>();
builder.Services.AddScoped<ITvManager, TvManagerMock>();
builder.Services.AddScoped<IAuthManager, AuthManager>();
builder.Services.AddSingleton<IKeyManager, KeyManager>();

builder.Services.AddControllersWithViews(options =>
{
    options.Filters.Add<LoggingFilter>();
});

builder.Services.AddSwaggerGen(c =>
    {
        c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
        {
            Description = "Enter your token from `/api/Auth/token` here",
            Name = "Authorization",
            In = ParameterLocation.Header,
            Type = SecuritySchemeType.Http,
            Scheme = "Bearer"
        });

        c.AddSecurityRequirement(new OpenApiSecurityRequirement()
        {
            {
                new OpenApiSecurityScheme
                {
                    Reference = new OpenApiReference
                    {
                        Type = ReferenceType.SecurityScheme,
                        Id = "Bearer"
                    },
                    Scheme = "oauth2",
                    Name = "Bearer",
                    In = ParameterLocation.Header,
                },
                new List<string>()
            }
        });
    }
);

// add signalr
builder.Services.AddSignalR();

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
                ValidateIssuerSigningKey = true,
            };
        }
    );

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();

if (app.Environment.IsDevelopment())
{
    // let the https be handled by a reverse proxy in production
    app.UseHttpsRedirection();
    // add swagger ui in development
    app.UseSwagger();
    app.UseSwaggerUI();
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
//app.UseCors("CorsPolicy");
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
public partial class Program
{
}