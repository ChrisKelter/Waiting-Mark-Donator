using WMD.Dto;

namespace WMD.Manager.Mock;

public class MobileManagerMock : IMobileManager
{
    static Category[] categories =
    {
        new Category("Umzug", 0),
        new Category("Tarif- & Produktberatung", 1),
        new Category("Rechnungs-erläuterung", 2),
        new Category("Änderung der Zahlweise (SEPA Mandat) /Abschlagsplan", 3),
        new Category("Stammdaten-änderung", 4),
        new Category("Hauseigentümer-wechsel", 5),
        new Category("Anmeldung Gewerbekunden", 6)
    };

    public StatusUpdate GetStatusUpdate(string id)
    {
        var seed = id.GetHashCode();
        Random r = new Random(seed);

        var waitTime = TimeSpan.FromSeconds(r.Next(60 * 3));
        return new StatusUpdate(
            r.Next(100, 1000).ToString(),
            categories[r.Next(categories.Length)].name,
            r.Next(100000, 1000000).ToString(),
            (DateTimeOffset.Now + waitTime).ToUnixTimeSeconds(),
            r.Next(10, 100).ToString(),
            waitTime.Seconds > 30 ? "waiting" : "ready");
    }

    public StatusUpdate GenerateStatusUpdateForCategoryId(long id)
    {
        var seed = id.GetHashCode();
        Random r = new Random(seed);

        var waitTime = TimeSpan.FromSeconds(r.Next(60 * 3));
        var statusUpdate = new StatusUpdate(
            r.Next(100, 1000).ToString(),
            categories[id].name,
            r.Next(100000, 1000000).ToString(),
            (DateTimeOffset.Now + waitTime).ToUnixTimeSeconds(),
            r.Next(10, 100).ToString(),
            waitTime.Seconds > 30 ? "waiting" : "ready",
            Guid.NewGuid().ToString());
        return statusUpdate;
    }

    public Category[] GetCategories()
    {
        return categories;
    }

    public void Cancel(string cancelNumber)
    {
        return;
    }

    public void Scanned(string id)
    {
        return;
    }
}