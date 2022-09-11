using Microsoft.EntityFrameworkCore;
using WMD.Data.Model;

namespace WMD.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Category> Categories => Set<Category>();
    public DbSet<WaitingMark> WaitingMarks => Set<WaitingMark>();
    public DbSet<Language> Languages => Set<Language>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Category>().Navigation(c => c.Name).AutoInclude();
        modelBuilder.Entity<Translatable>().Navigation(t => t.Translations).AutoInclude();
        modelBuilder.Entity<Translation>().Navigation(t => t.Language).AutoInclude();
    }
}