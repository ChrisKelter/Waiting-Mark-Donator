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
        var categories = await _categoryManager.Load();
        return categories.Select(CategoryDto.FromModel).ToList();
    }

    [HttpGet("categories/{categoryId:guid}/select")]
    public async Task<ActionResult<WaitingMarkDto>> SelectCategory(Guid categoryId)
    {
        var result = await _donatorManager.GenerateMark(categoryId);
        return result.IsSuccess ? WaitingMarkDto.FromModel(result.Value) : BadRequest(result.Reason);
    }
}