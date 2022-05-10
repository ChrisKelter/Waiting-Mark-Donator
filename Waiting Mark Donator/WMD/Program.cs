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

builder.Services.AddControllersWithViews();

// add signalr
builder.Services.AddSignalR();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();

// let the https be handled by a reverse proxy in production
if (app.Environment.IsDevelopment())
    app.UseHttpsRedirection();

app.UseStaticFiles();
app.UseRouting();


app.MapControllerRoute(
    "default",
    "{controller}/{action=Index}/{id?}");

app.MapFallbackToFile("index.html");

// signaleR endpoints
//app.UseCors("CorsPolicy");
app.UseEndpoints(endpoints =>
{
    endpoints.MapControllers();
    endpoints.MapHub<TvHub>("/hub/tv");
    endpoints.MapHub<DonatorHub>("/hub/donator");
    endpoints.MapHub<MobileHub>("/hub/mobile");
});


app.Run();