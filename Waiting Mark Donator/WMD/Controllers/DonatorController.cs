using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WMD.Dto;
using WMD.Manager;

namespace WMD.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class DonatorController : ControllerBase
{
    private readonly ICategoryManager _categoryManager;
    private readonly IDonatorManager _donatorManager;

    public DonatorController(IDonatorManager donatorManager, ICategoryManager categoryManager)
    {
        _donatorManager = donatorManager;
        _categoryManager = categoryManager;
    }

    [HttpGet("categories")]
    public async Task<List<CategoryDto>> Get()
    {
        return await _categoryManager.Load();
    }

    [HttpGet("categories/{categoryId:long}/select")]
    public async Task<ActionResult<StatusUpdate>> SelectCategory(long categoryId)
    {
        return await _donatorManager.GenerateStatusUpdateForCategoryId(categoryId);
    }
}