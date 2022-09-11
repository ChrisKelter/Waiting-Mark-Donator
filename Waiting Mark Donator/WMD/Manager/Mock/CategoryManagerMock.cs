using WMD.Dto;

namespace WMD.Manager.Mock;

public class CategoryManagerMock : ICategoryManager
{
    private static readonly CategoryDto[] Categories =
    {
        new("0", new Dictionary<string, string>
        {
            { "de", "Umzug" }, { "en", "Relocation" }
        }),
        new("1", new Dictionary<string, string>
        {
            { "de", "Tarif & Produktberatung" }, { "en", "Tariff & product advice" }
        }),
        new("2", new Dictionary<string, string>
        {
            { "de", "Rechnungserläuterung" }, { "en", "Explanation of invoice" }
        }),
        new("3", new Dictionary<string, string>
        {
            { "de", "Änderung der Zahlweise (SEPA)" }, { "en", "Change of payment method (SEPA)" }
        }),
        new("4", new Dictionary<string, string>
        {
            { "de", "Stammdatenänderung" }, { "en", "Change of personal Data" }
        }),
        new("5", new Dictionary<string, string>
        {
            { "de", "Hauseigentümerwechsel" }, { "en", "Change of homeownership" }
        }),
        new("6", new Dictionary<string, string>
        {
            { "de", "Anmeldung Gewerbekunden" }, { "en", "Registration commercial customers" }
        })
    };

    public Task<List<CategoryDto>> Load()
    {
        return Task.FromResult(Categories.ToList());
    }

    public Task<CategoryDto> Create(CategoryCreateRequest categoryDto)
    {
        throw new NotImplementedException();
    }
}