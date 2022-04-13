using WMD.Dto;

namespace WMD.Manager.Mock;

public class MobileManagerMock : IMobileManager
{
    static string[] categories =
    {
        "Umzug",
        "Tarif-/Produktberatung",
        "Rechnungserläuterung",
        "Änderung der Zahlweise (SEPA Mandat) /Abschlagsplan",
        "Stammdatenänderung",
        "Hauseigentümerwechsel",
        "Anmeldung Gewerbekunden",
    };

    public StatusUpdate GetStatusUpdate(string id)
    {
        var seed = id.GetHashCode();
        Random r = new Random(seed);

        var waitTime = TimeSpan.FromSeconds(r.Next(60 * 3));
        return new StatusUpdate(
            r.Next(100, 1000).ToString(),
            categories[r.Next(categories.Length)],
            r.Next(100000, 1000000).ToString(),
            (DateTimeOffset.Now + waitTime).ToUnixTimeSeconds(),
            r.Next(10, 100).ToString(),
            waitTime.Seconds > 30 ? "waiting" : "ready");
    }

    public void Cancel(string cancelNumber)
    {
        return;
    }
}