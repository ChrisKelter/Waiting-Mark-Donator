using Microsoft.AspNetCore.Mvc;
using WMD.Dto;
using WMD.Manager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TvController : ControllerBase
{
    private readonly ITvManager _tvManager;
    public TvController(ITvManager tvManager)
    {
        _tvManager = tvManager;
    }
    
    [HttpGet("/waiting-queue")]
    public IList<WaitingQueue> GetWaitingQueue()
    {
        return _tvManager.GetWaitingQueues();
    }
    
    [HttpGet("/active-queue")]
    public IList<ActiveQueue> GetActiveQueue()
    {
        return _tvManager.GetActiveQueues();
    }
}