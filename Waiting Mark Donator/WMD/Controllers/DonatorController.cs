using DSCP.Manager;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WMD.Dto;
using WMD.Manager;
using WMD.Manager.Model;

namespace WMD.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class DonatorController : ControllerBase
{
    private readonly ICategoryManager _categoryManager;
    private readonly IDonatorManager _donatorManager;
    private readonly IMailManager _mailManager;


    public DonatorController(IDonatorManager donatorManager, ICategoryManager categoryManager, IMailManager mailManager)
    {
        _donatorManager = donatorManager;
        _categoryManager = categoryManager;
        _mailManager = mailManager;

    }

    [HttpGet("categories")]
    public async Task<List<Category>> Get()
    {
        return await _categoryManager.Load();
    }

    [HttpGet("categories/{categoryId:long}/select")]
    public async Task<ActionResult<StatusUpdate>> SelectCategory(long categoryId)
    {
        return await _donatorManager.GenerateStatusUpdateForCategoryId(categoryId);
    }

    [AllowAnonymous]
    [HttpPost("error")]
    public async Task<ActionResult<ErrorCodeDto>> HandleError([FromBody] ErrorCodeDto dto)
    {

        try
        {   
            await _mailManager.SendMail(new EmailModel("Eduard Frankford", "eduard.frankford@gmail.com", "Problem with printer", "Error Code: " + dto.errorMessage + "\nConfiguration details: \n  Host:" +dto.host + "\n  Use Thermal: " +dto.isThermal ));
            return Ok();
        }

        catch (Exception e)
        {
            Console.WriteLine(e);
            return Problem("Send mail failed");
        }
    }
}