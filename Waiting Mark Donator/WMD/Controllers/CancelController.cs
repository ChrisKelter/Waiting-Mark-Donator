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
    public async Task Cancel([FromQuery] string cancelNumber)
    {
        await _cancelManager.Cancel(cancelNumber);
    }

    [HttpDelete("mobile")]
    public async Task CancelMobile([FromQuery] string cancelNumber, [FromQuery] string id)
    {
        await _cancelManager.Cancel(cancelNumber, id);
    }
}