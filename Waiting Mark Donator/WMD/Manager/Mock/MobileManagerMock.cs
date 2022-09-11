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

        var categoryId = int.TryParse(id.Split('_').FirstOrDefault(""), out var parsed)
            ? parsed % categories.Count
            : r.Next(categories.Count);

        var waitTime = categoryId == 2 ? TimeSpan.Zero : TimeSpan.FromMinutes(new Random().Next(2, 30));

        var statusUpdate = new StatusUpdate(
            r.Next(100, 1000).ToString(),
            categories[categoryId].Name,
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