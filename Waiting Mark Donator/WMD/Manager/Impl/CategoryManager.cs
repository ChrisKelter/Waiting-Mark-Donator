using Microsoft.EntityFrameworkCore;
using WMD.Data;
using WMD.Data.Model;
using WMD.Dto;

namespace WMD.Manager.Impl;

public class CategoryManager : ICategoryManager
{
    private readonly AppDbContext _dbContext;

    public CategoryManager(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<List<Category>> Load() =>
        await _dbContext.Categories
            .ToListAsync();

    public Task<Category?> Load(Guid id) => _dbContext.Categories.SingleOrDefaultAsync(x => x.Id == id);

    public async Task<Result<Category>> Create(CategoryCreateRequest request)
    {
        var category = new Category
        {
            Name = Translatable.FromDictionary(request.Name),
        };

        foreach (var translation in category.Name.Translations)
        {
            await LoadLanguage(translation);
        }

        _dbContext.Add(category);
        await _dbContext.SaveChangesAsync();

        return ResultExtensions.Success(category);
    }

    private async Task LoadLanguage(Translation translation)
    {
        var storedLanguage = await _dbContext.Languages
            .Where(l => l.Code.Equals(translation.Language.Code))
            .FirstOrDefaultAsync();

        if (storedLanguage != null) translation.Language = storedLanguage;
    }
}