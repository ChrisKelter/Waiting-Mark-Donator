using Microsoft.AspNetCore.SignalR;

namespace WMD.Hubs;

public class DonatorHub : Hub<IDonatorHub>
{
}

public interface IDonatorHub
{
    Task Scanned(string id);
}