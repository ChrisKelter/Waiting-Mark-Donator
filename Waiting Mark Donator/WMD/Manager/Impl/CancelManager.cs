using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using WMD.Data;
using WMD.Data.Model;
using WMD.Hubs;
using static WMD.Manager.ResultExtensions;

namespace WMD.Manager;

public class CancelManager : ICancelManager
{
    public record InvalidCancelnumberError() : ErrorResult("Invalid cancel number");

    public record InvalidStatusError() : ErrorResult("Invalid status");

    private readonly AppDbContext _dbContext;
    private readonly ILogger<CancelManager> _logger;

    private readonly IHubContext<TvHub, ITvHub> _tvHub;
    private readonly IHubContext<MobileHub, IMobileHub> _mobileHub;


    public CancelManager(AppDbContext dbContext, ILogger<CancelManager> logger, IHubContext<TvHub, ITvHub> tvHub,
        IHubContext<MobileHub, IMobileHub> mobileHub)
    {
        _dbContext = dbContext;
        _logger = logger;
        _tvHub = tvHub;
        _mobileHub = mobileHub;
    }

    public async Task<Result> Cancel(string cancelNumber)
    {
        var mark = await _dbContext.WaitingMarks.SingleOrDefaultAsync(m => m.CancelNumber == cancelNumber);
        if (mark is null)
        {
            _logger.LogInformation("Mark with cancel number {CancelNumber} not found", cancelNumber);
            return new InvalidCancelnumberError();
        }

        return await Cancel(mark);
    }

    public async Task<Result> Cancel(string cancelNumber, string id)
    {
        var mark = await _dbContext.WaitingMarks.SingleOrDefaultAsync(m => m.CancelNumber == cancelNumber);
        if (mark is null)
        {
            _logger.LogInformation("Mark with cancel number {CancelNumber} not found", cancelNumber);
            return new InvalidCancelnumberError();
        }

        var guid = Guid.TryParse(id, out var result) ? result : Guid.Empty;
        if (mark.Id != guid)
        {
            _logger.LogInformation("Tried to cancel mark with cancel number {CancelNumber} but has wrong id {Id}",
                cancelNumber, id);
            return new InvalidCancelnumberError();
        }

        return await Cancel(mark);
    }

    private async Task<Result> Cancel(WaitingMark mark)
    {
        if (mark.Status != Status.Waiting)
        {
            _logger.LogInformation("Tried to cancel mark but has wrong status {Status}", mark.Status);
            return new InvalidStatusError();
        }

        mark.Status = Status.Cancelled;
        _dbContext.Update(mark);
        await _dbContext.SaveChangesAsync();
        await UpdateEstimatedTimes();
        _logger.LogInformation("Canceled mark {@Mark}", mark);

        await _tvHub.Clients.All.UpdateWaitingQueue();
        await _mobileHub.Clients.Group(mark.Id.ToString()).WaitingMarkUpdate(mark.Id.ToString());
        return Success();
    }

    private async Task UpdateEstimatedTimes()
    {
        // TODO: Update estimated times
    }
}