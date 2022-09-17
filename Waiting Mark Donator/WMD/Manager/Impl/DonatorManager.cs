using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using WMD.Data;
using WMD.Data.Model;
using WMD.Hubs;

namespace WMD.Manager;

public class DonatorManager : IDonatorManager
{
    public record CategoryNotFoundError() : ErrorResult<WaitingMark>("Category not found");

    private readonly AppDbContext _dbContext;
    private readonly ICategoryManager _categoryManager;
    private readonly Random _random = new();
    private readonly IHubContext<TvHub, ITvHub> _tvHub;

    public DonatorManager(AppDbContext dbContext, ICategoryManager categoryManager, IHubContext<TvHub, ITvHub> tvHub)
    {
        _dbContext = dbContext;
        _categoryManager = categoryManager;
        _tvHub = tvHub;
    }


    public async Task<Result<WaitingMark>> GenerateMark(Guid categoryId)
    {
        var category = await _categoryManager.Load(categoryId);
        if (category == null) return new CategoryNotFoundError();


        var mark = new WaitingMark
        {
            CancelNumber = GenerateCancelNumber(),
            Category = category,
            EstimatedReadyTime = await EstimateTime(category),
            Number = await NextNumber(),
            Room = "Allgemein" // TODO: implement room management
        };

        _dbContext.WaitingMarks.Add(mark);
        await _dbContext.SaveChangesAsync();
        await _tvHub.Clients.All.UpdateWaitingQueue();
        return ResultExtensions.Success(mark);
    }

    private async Task<int> NextNumber()
    {
        var last = await _dbContext.WaitingMarks
            .Where(m => m.Status != Status.Done)
            .Select(m => m.Number)
            .DefaultIfEmpty()
            .MaxAsync();
        return last + 1;
    }

    private async Task<DateTimeOffset> EstimateTime(Category category)
    {
        var lastWaiting = await _dbContext.WaitingMarks
            .Include(m => m.Category)
            .Where(m => m.Status == Status.Waiting)
            .OrderByDescending(m => m.EstimatedReadyTime)
            .FirstOrDefaultAsync();

        if (lastWaiting == null)
            return DateTimeOffset.Now;

        var lastReady = lastWaiting.EstimatedReadyTime <= DateTimeOffset.Now
            ? DateTimeOffset.Now
            : lastWaiting.EstimatedReadyTime;

        return lastReady.Add(lastWaiting.Category.AverageWaitingTime);
    }

    private string GenerateCancelNumber()
    {
        string cancelNumber;
        do
        {
            cancelNumber = _random.Next(100000, 1000000).ToString();
        } while (Exists(cancelNumber));

        return cancelNumber;
    }

    private bool Exists(string cancelNumber) => _dbContext.WaitingMarks
        .Any(x => x.CancelNumber == cancelNumber);
}