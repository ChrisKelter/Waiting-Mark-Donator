using WMD.Dto;

namespace WMD.Hubs;

public interface ITvHub
{
    Task DisplayMessage(string message);
    Task DisplayActiveQueue(IEnumerable<ActiveQueue> message);
    Task DisplayWaitingQueue(IEnumerable<WaitingQueue> message);
}