using Microsoft.AspNetCore.Mvc;
using WMD.Dto;
using WMD.Manager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MobileController : ControllerBase
{
    private readonly IMobileManager _mobileManager;

    public MobileController(IMobileManager mobileManager)
    {
        _mobileManager = mobileManager;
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
}