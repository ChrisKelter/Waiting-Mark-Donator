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
    private readonly IHubContext<TvHub, ITvHub> _hub;

    public TvController(ITvManager tvManager, IHubContext<TvHub, ITvHub> _hub)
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
    public async Task Trigger()
    {
        Console.Out.WriteLine("Triggering new waiting and active queue");

        await _hub.Clients.All.DisplayWaitingQueue(GetWaitingQueue());
        await _hub.Clients.All.DisplayActiveQueue(GetActiveQueue());
    }
}