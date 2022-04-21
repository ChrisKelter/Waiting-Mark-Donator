using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using WMD.Dto;
using WMD.Hubs;
using WMD.Manager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MobileController : ControllerBase
{
    private readonly IMobileManager _mobileManager;
    private IHubContext<MobileHub, IMobileHub> _hub;

    public MobileController(IMobileManager mobileManager, IHubContext<MobileHub, IMobileHub> hub)
    {
        _mobileManager = mobileManager;
        _hub = hub;
    }

    [HttpGet]
    public async Task<ActionResult<StatusUpdate>> Get([FromQuery] string id)
    {
        return await _mobileManager.GetStatusUpdate(id);
    }

    [HttpPost("scanned/{id}")]
    public async Task<IActionResult> Scanned(string id)
    {
        if (id.Length < 2) return BadRequest("id too short");
        await _mobileManager.Scanned(id);
        return Ok();
    }

    // TODO: remove later only for manual testing to force create new queues
    [HttpGet("trigger/{id}")]
    public async Task Trigger(string id)
    {
        await Console.Out.WriteLineAsync($"Triggering new waitingmark update for mark with id: {id}");
        await _hub.Clients.All.WaitingMarkUpdate(id);
    }
}