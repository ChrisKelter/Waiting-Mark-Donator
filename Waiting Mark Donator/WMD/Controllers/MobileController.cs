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
}