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
public class PrinterController : ControllerBase
{
    private readonly IMailManager _mailManager;


    public PrinterController(IMailManager mailManager)
    {
        _mailManager = mailManager;
    }

    [Authorize]
    [HttpPost("error")]
    public async Task<ActionResult<ErrorCodeDto>> HandleError([FromBody] ErrorCodeDto dto)
    {

        try
        {
            await _mailManager.SendMail(new EmailModel("Problem with printer", "Error Code: " + dto.errorMessage + "\nConfiguration details: \n  Host:" + dto.host + "\n  Use Thermal: " + dto.isThermal));
            return Ok();
        }

        catch (Exception e)
        {
            Console.WriteLine(e);
            return Problem("Send mail failed");
        }
    }
}