using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using WMD.Dto;
using WMD.Hubs;
using WMD.Manager;

namespace WMD.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TvController : ControllerBase
{
    private readonly IHubContext<TvHub, ITvHub> _hub;
    private readonly ITvManager _tvManager;

    public TvController(ITvManager tvManager, IHubContext<TvHub, ITvHub> hub)
    {
        _tvManager = tvManager;
        _hub = hub;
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
    [AllowAnonymous]
    [HttpGet("trigger")]
    public async Task Trigger()
    {
        await Console.Out.WriteLineAsync("Triggering new waiting and active queue");
        await _hub.Clients.All.UpdateWaitingQueue();
        await _hub.Clients.All.UpdateActiveQueue();
    }
}