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

    [HttpPost("error")]
    public async Task<ActionResult<ErrorCodeDto>> HandleError([FromBody] ErrorCodeDto dto)
    {
        try
        {
            var mailBody =
                "Error Code: " + dto.errorMessage + "<br />" +
                "Configuration details:" +
                "<ul>" +
                "<li> Device name: " + User.Identity?.Name + "<br />" +
                "<li> Host: " + dto.host + "<br />" +
                "<li> Use Thermal: " + dto.isThermal;
            var emailModel = new EmailModel("Problem with printer", mailBody);
            await _mailManager.SendMail(emailModel);
            return Ok();
        }

        catch (Exception e)
        {
            Console.WriteLine(e);
            return Problem("Send mail failed");
        }
    }
}