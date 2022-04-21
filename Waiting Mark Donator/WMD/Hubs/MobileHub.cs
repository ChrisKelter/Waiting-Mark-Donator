using Microsoft.AspNetCore.SignalR;

namespace WMD.Hubs;

public class MobileHub : Hub<IMobileHub>
{
}

public interface IMobileHub
{
    Task WaitingMarkUpdate(string id);
}