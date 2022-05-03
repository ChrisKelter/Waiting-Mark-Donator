using Microsoft.AspNetCore.SignalR;

namespace WMD.Hubs;

public class TvHub : Hub<ITvHub>
{
}

public interface ITvHub
{
    Task UpdateActiveQueue();
    Task UpdateWaitingQueue();
}