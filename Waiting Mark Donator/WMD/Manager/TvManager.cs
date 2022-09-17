using Microsoft.EntityFrameworkCore;
using WMD.Data;
using WMD.Data.Model;
using WMD.Dto;

namespace WMD.Manager;

public class TvManager : ITvManager
{
    private readonly AppDbContext _dbContext;

    public TvManager(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IList<ActiveQueue>> GetActiveQueues() => await _dbContext.WaitingMarks
        .Where(m => m.Status == Status.Ready)
        .Select(m => new ActiveQueue(m.Number.ToString(), m.Room))
        .ToListAsync();

    public async Task<IList<WaitingQueue>> GetWaitingQueues() => await _dbContext.WaitingMarks
        .Where(m => m.Status == Status.Waiting)
        .Select(m => new WaitingQueue(m.Number.ToString(), m.EstimatedReadyTime))
        .ToListAsync();
}