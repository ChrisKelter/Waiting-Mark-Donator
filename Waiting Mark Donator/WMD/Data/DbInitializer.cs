using WMD.Dto;
using WMD.Manager;

namespace WMD.Data;

/// <summary>
/// DbInitializer is responsible for initializing the database
/// </summary>
public static class DbInitializer
{
    /// <summary>
    /// Ensures that the database has been created.
    /// Create and add the required user roles and stores them in the database.
    /// </summary>
    /// <param name="serviceProvider"></param>
    public static async Task Initialize(IServiceProvider serviceProvider)
    {
        var context = serviceProvider.GetRequiredService<AppDbContext>();
        var logger = serviceProvider.GetRequiredService<ILoggerFactory>().CreateLogger(nameof(DbInitializer));
        using var scope = logger.BeginScope("Initializing database");

        var deleted = await context.Database.EnsureDeletedAsync();
        if (deleted) logger.LogInformation("old db deleted");

        await context.Database.EnsureCreatedAsync();
        logger.LogInformation("database created");

        // create categories
        var categoryManager = serviceProvider.GetRequiredService<ICategoryManager>();
        await categoryManager.Create(new CategoryCreateRequest(new Dictionary<string, string>()
        {
            { "en", "Category 1" },
            { "de", "Kategorie 1" }
        }));

        await categoryManager.Create(new CategoryCreateRequest(new Dictionary<string, string>()
        {
            { "en", "Category 2" },
            { "de", "Kategorie 2" }
        }));
    }
}