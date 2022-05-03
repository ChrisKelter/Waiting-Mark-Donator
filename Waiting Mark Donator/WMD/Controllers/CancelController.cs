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

    [HttpDelete]
    public async Task Cancel([FromQuery] string cancelNumber)
    {
        await _cancelManager.Cancel(cancelNumber);
    }
}