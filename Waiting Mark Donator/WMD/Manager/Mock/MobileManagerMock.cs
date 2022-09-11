using Microsoft.AspNetCore.SignalR;
using WMD.Dto;
using WMD.Hubs;

namespace WMD.Manager.Mock;

public class MobileManagerMock : IMobileManager
{
    private readonly ICategoryManager _categoryManager;
    private readonly IHubContext<DonatorHub, IDonatorHub> _donatorHub;

    public MobileManagerMock(ICategoryManager categoryManager, IHubContext<DonatorHub, IDonatorHub> donatorHub)
    {
        _categoryManager = categoryManager;
        _donatorHub = donatorHub;
    }

    public async Task<StatusUpdate> GetStatusUpdate(string id)
    {
        var categories = await _categoryManager.Load();
        var seed = id.GetHashCode();
        var r = new Random(seed);

        var categoryId = Guid.Parse(id.Split('_').First());
        var category = categories.First(c => c.Id == categoryId);
        var waitTime = categories.IndexOf(category) == 2
            ? TimeSpan.Zero
            : TimeSpan.FromMinutes(new Random().Next(2, 30));

        var statusUpdate = new StatusUpdate(
            r.Next(100, 1000).ToString(),
            category.Name.ToDictionary(),
            r.Next(100000, 1000000).ToString(),
            (DateTimeOffset.Now + waitTime).ToUnixTimeSeconds(),
            r.Next(10, 100).ToString(),
            waitTime.TotalSeconds > 10 ? "waiting" : "ready",
            id);
        return statusUpdate;
    }

    public async Task Scanned(string id)
    {
        await _donatorHub.Clients.All.Scanned(id);
    }
}