using WMD.Data.Model;
using WMD.Dto;

namespace WMD.Manager.Mock;

public class CategoryManagerMock : ICategoryManager
{
    private static ISet<Category> Categories = new[]
    {
        ("Tarif & Produktberatung", "Tariff & product advice"),
        ("Rechnungserläuterung", "Explanation of invoice"),
        ("Änderung der Zahlweise (SEPA)", "Change of payment method (SEPA)"),
        ("Hauseigentümerwechsel", "Change of homeownership"),
        ("Stammdatenänderung", "Change of personal Data"),
        ("Anmeldung Gewerbekunden", "Registration commercial customers")
    }.Select(CreateCategory).ToHashSet();

    private static Category CreateCategory((string, string) name)
    {
        var (de, en) = name;
        return new Category
        {
            Id = Guid.NewGuid(), Name = new Translatable
            {
                Id = Guid.NewGuid(),
                Translations = new HashSet<Translation>
                {
                    new()
                        { Id = Guid.NewGuid(), Language = new Language { Code = "de" }, Text = de },
                    new()
                        { Id = Guid.NewGuid(), Language = new Language { Code = "de" }, Text = en }
                }
            }
        };
    }

    public Task<List<Category>> Load()
    {
        return Task.FromResult(Categories.ToList());
    }

    public Task<Category?> Load(Guid id)
    {
        var category = Categories.SingleOrDefault(c => c.Id == id);
        return Task.FromResult(category);
    }

    public Task<Result<Category>> Create(CategoryCreateRequest request)
    {
        var cat = new Category
        {
            Id = Guid.NewGuid(),
            Name = Translatable.FromDictionary(request.Name)
        };
        Categories.Add(cat);
        Result<Category> successResult = ResultExtensions.Success(cat);
        return Task.FromResult(successResult);
    }
}