using WMD.Dto;

namespace WMD.Manager;

public class CategoryManagerMock : ICategoryManager
{
    private static readonly Category[] Categories =
    {
        new(0, "Umzug"),
        new(1, "Tarif- & Produktberatung"),
        new(2, "Rechnungserläuterung"),
        new(3, "Änderung der Zahlweise (SEPA Mandat) /Abschlagsplan"),
        new(4, "Stammdatenänderung"),
        new(5, "Hauseigentümerwechsel"),
        new(6, "Anmeldung Gewerbekunden")
    };

    public Task<List<Category>> Load()
    {
        return Task.FromResult(Categories.ToList());
    }
}