using WMD.Dto;

namespace WMD.Manager;

public interface ITvManager
{
    public Task<IList<ActiveQueue>> GetActiveQueues();
    public Task<IList<WaitingQueue>> GetWaitingQueues();
}