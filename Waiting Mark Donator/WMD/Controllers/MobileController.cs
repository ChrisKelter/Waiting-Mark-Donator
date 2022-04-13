using Microsoft.AspNetCore.Mvc;
using WMD.Dto;
using WMD.Manager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MobileController : ControllerBase
{
    private readonly ILogger<MobileController> _logger;
    private readonly IMobileManager _mobileManager;

    public MobileController(ILogger<MobileController> logger, IMobileManager mobileManager)
    {
        _logger = logger;
        _mobileManager = mobileManager;
    }

    [HttpGet]
    public StatusUpdate Get([FromQuery] string id)
    {
        return _mobileManager.GetStatusUpdate(id);
    }

    [HttpDelete("cancel")]
    public void Cancel([FromQuery] string cancelNumber)
    {
        _mobileManager.Cancel(cancelNumber);
    }
}