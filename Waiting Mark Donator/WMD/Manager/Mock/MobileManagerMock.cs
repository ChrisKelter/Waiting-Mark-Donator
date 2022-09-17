using Microsoft.AspNetCore.SignalR;
using WMD.Data.Model;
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

    public async Task<Result<WaitingMark>> GetStatusUpdate(string id)
    {
        var categories = await _categoryManager.Load();
        var seed = id.GetHashCode();
        var r = new Random(seed);

        var ids = id.Split('_');
        var categoryId = Guid.Parse(ids[0]);
        var markId = Guid.Parse(ids[1]);

        var category = categories.First(c => c.Id == categoryId);
        var waitTime = categories.IndexOf(category) == 2
            ? TimeSpan.Zero
            : TimeSpan.FromMinutes(new Random().Next(2, 30));


        var waitingMark = new WaitingMark()
        {
            Id = markId,
            Category = category,
            EstimatedReadyTime = DateTimeOffset.Now.Add(waitTime),
            Status = waitTime == TimeSpan.Zero ? Status.Ready : Status.Waiting,
            Room = r.Next(10, 100).ToString(),
            CancelNumber = r.Next(100000, 1000000).ToString(),
            Number = r.Next(100000, 1000000)
        };
        return ResultExtensions.Success(waitingMark);
    }

    public async Task<Result> Scanned(string id)
    {
        await _donatorHub.Clients.All.Scanned(id);
        return ResultExtensions.Success();
    }
}