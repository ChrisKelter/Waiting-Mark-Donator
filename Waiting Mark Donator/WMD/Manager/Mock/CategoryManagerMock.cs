using WMD.Dto;

namespace WMD.Manager;

public class CategoryManagerMock : ICategoryManager
{
    private static readonly Category[] Categories =
    {
        new(0, "Umzug"),
        new(1, "Tarif- & Produktberatung"),
        new(2, "Rechnungs-erläuterung"),
        new(3, "Änderung der Zahlweise (SEPA Mandat) /Abschlagsplan"),
        new(4, "Stammdaten-änderung"),
        new(5, "Hauseigentümer-wechsel"),
        new(6, "Anmeldung Gewerbekunden")
    };

    public Task<List<Category>> Load()
    {
        return Task.FromResult(Categories.ToList());
    }
}