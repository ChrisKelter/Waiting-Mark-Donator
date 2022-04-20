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
    public StatusUpdate Get([FromQuery] string id)
    {
        return _mobileManager.GetStatusUpdate(id);
    }

    [HttpGet("categories")]
    public string[] Get()
    {
        return _mobileManager.GetCategories();
    }

    [HttpDelete("cancel")]
    public void Cancel([FromQuery] string cancelNumber)
    {
        _mobileManager.Cancel(cancelNumber);
    }
}