using WMD.Dto;

namespace WMD.Manager;

public interface ITvManager
{
    public IList<ActiveQueue> GetActiveQueues();
    public IList<WaitingQueue> GetWaitingQueues();
}