using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using WMD.Dto;
using WMD.Hubs;
using WMD.Manager;

namespace WMD.Controllers;

// TODO: refactor, split up into MobileController and DonatorController

[ApiController]
[Route("api/[controller]")]
public class MobileController : ControllerBase
{
    private readonly IMobileManager _mobileManager;
    private readonly IHubContext<DonatorHub, IDonatorHub> _hub;

    public MobileController(IMobileManager mobileManager, IHubContext<DonatorHub, IDonatorHub> hub)
    {
        _mobileManager = mobileManager;
        _hub = hub;
    }

    [HttpGet]
    public StatusUpdate Get([FromQuery] string id)
    {
        return _mobileManager.GetStatusUpdate(id);
    }

    [HttpGet("categories")]
    public Category[] Get()
    {
        return _mobileManager.GetCategories();
    }

    [HttpGet("categories/{categoryId:long}/select")]
    public StatusUpdate SelectCategory(long categoryId)
    {
        return _mobileManager.GenerateStatusUpdateForCategoryId(categoryId);
    }

    [HttpDelete("cancel")]
    public void Cancel([FromQuery] string cancelNumber)
    {
        _mobileManager.Cancel(cancelNumber);
    }

    [HttpPost("scanned/{id}")]
    public async Task<IActionResult> Scanned(string id)
    {
        if (id.Length < 2) return BadRequest("id too short");
        await _hub.Clients.All.Scanned(id);
        return Ok();
    }
}