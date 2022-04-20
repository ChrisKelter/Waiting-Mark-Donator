using Microsoft.AspNetCore.SignalR;

namespace WMD.Hubs;

public class TvHub : Hub<ITvHub>
{
    public void Hello()
    {
        Clients.Caller.DisplayMessage("Hello from the SignalrTvHub!");
    }
}