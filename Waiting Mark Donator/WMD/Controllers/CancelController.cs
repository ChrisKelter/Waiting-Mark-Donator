using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WMD.Manager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CancelController : ControllerBase
{
    private readonly ICancelManager _cancelManager;

    public CancelController(ICancelManager cancelManager)
    {
        _cancelManager = cancelManager;
    }

    [Authorize]
    [HttpDelete]
    public async Task<ActionResult> Cancel([FromQuery] string cancelNumber)
    {
        var (isSuccess, reason) = await _cancelManager.Cancel(cancelNumber);
        return isSuccess ? Ok() : BadRequest(reason);
    }

    [HttpDelete("mobile")]
    public async Task<ActionResult> CancelMobile([FromQuery] string cancelNumber, [FromQuery] string id)
    {
        var (isSuccess, reason) = await _cancelManager.Cancel(cancelNumber, id);
        return isSuccess ? Ok() : BadRequest(reason);
    }
}