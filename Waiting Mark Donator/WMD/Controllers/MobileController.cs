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
    private readonly IHubContext<MobileHub, IMobileHub> _mobileHub;

    public MobileController(IMobileManager mobileManager, IHubContext<MobileHub, IMobileHub> mobileHub)
    {
        _mobileManager = mobileManager;
        _mobileHub = mobileHub;
    }

    [HttpGet]
    public async Task<ActionResult<WaitingMarkDto>> Get([FromQuery] string id)
    {
        var result = await _mobileManager.GetStatusUpdate(id);
        return result.IsSuccess ? WaitingMarkDto.FromModel(result.Value) : BadRequest(result.Reason);
    }

    [HttpPost("scanned/{id}")]
    public async Task<IActionResult> Scanned(string id)
    {
        if (id.Length < 2) return BadRequest("id too short");
        await _mobileManager.Scanned(id);
        return Ok();
    }

    [HttpPost("join-group/{markId}/{connectionId}")]
    public async Task<IActionResult> JoinGroup(string markId, string connectionId)
    {
        if (markId.Length < 2) return BadRequest("markId too short");
        if (connectionId.Length < 2) return BadRequest("connectionId too short");
        await _mobileHub.Groups.AddToGroupAsync(connectionId, markId);
        await Console.Out.WriteLineAsync($"Client {connectionId} joined group {markId}");
        return Ok();
    }

    // TODO: remove later only for manual testing to force create new queues
    [HttpGet("trigger/{id}")]
    public async Task Trigger(string id)
    {
        await Console.Out.WriteLineAsync($"Triggering new waitingmark update for mark with id: {id}");
        await _mobileHub.Clients.Group(id).WaitingMarkUpdate(id);
        await _mobileHub.Clients.All.WaitingMarkUpdate(id);
    }
}