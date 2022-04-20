using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using WMD.Dto;
using WMD.Hubs;
using WMD.Manager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TvController : ControllerBase
{
    private readonly ITvManager _tvManager;
    private readonly IHubContext<TvHub> _hub;

    public TvController(ITvManager tvManager, IHubContext<TvHub> _hub)
    {
        _tvManager = tvManager;
        this._hub = _hub;
    }

    [HttpGet("waiting-queue")]
    public IList<WaitingQueue> GetWaitingQueue()
    {
        return _tvManager.GetWaitingQueues();
    }

    [HttpGet("active-queue")]
    public IList<ActiveQueue> GetActiveQueue()
    {
        return _tvManager.GetActiveQueues();
    }

    // TODO: remove later only for manual testing to force create new queues
    [HttpGet("trigger")]
    public void Trigger()
    {
        Console.Out.WriteLine("Triggering new waiting and active queue");
        _hub.Clients.All.SendAsync("DisplayWaitingQueue", GetWaitingQueue());
        _hub.Clients.All.SendAsync("DisplayActiveQueue", GetActiveQueue());
    }
}