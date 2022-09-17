using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using WMD.Data;
using WMD.Data.Model;
using WMD.Hubs;

namespace WMD.Manager;

class MobileManager : IMobileManager
{
    public record InvalidIdError() : ErrorResult<WaitingMark>("Invalid ID");

    private readonly IHubContext<DonatorHub, IDonatorHub> _donatorHub;
    private readonly AppDbContext _dbContext;

    public MobileManager(IHubContext<DonatorHub, IDonatorHub> donatorHub, AppDbContext dbContext)
    {
        _donatorHub = donatorHub;
        _dbContext = dbContext;
    }

    public async Task<Result<WaitingMark>> GetStatusUpdate(string id)
    {
        if (!Guid.TryParse(id, out var guid)) return new InvalidIdError();

        var waitingMark = await _dbContext.WaitingMarks
            .Include(m => m.Category)
            .FirstOrDefaultAsync(wm => wm.Id == guid);

        return waitingMark != null
            ? ResultExtensions.Success(waitingMark)
            : new InvalidIdError();
    }

    public async Task<Result> Scanned(string id)
    {
        if (!Guid.TryParse(id, out var guid)) return new InvalidIdError();
        var exists = await _dbContext.WaitingMarks.AnyAsync(m => m.Id == guid);
        if (!exists) return new InvalidIdError();
        await _donatorHub.Clients.All.Scanned(id);
        return ResultExtensions.Success();
    }
}