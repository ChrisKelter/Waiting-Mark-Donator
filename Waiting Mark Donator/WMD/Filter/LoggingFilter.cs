using Microsoft.AspNetCore.Mvc.Controllers;
using Microsoft.AspNetCore.Mvc.Filters;

namespace WMD.Filter;

public class LoggingFilter : IActionFilter
{
    private readonly ILoggerFactory _loggerFactory;

    public LoggingFilter(ILoggerFactory loggerFactory)
    {
        _loggerFactory = loggerFactory;
    }

    public void OnActionExecuting(ActionExecutingContext context)
    {
        var controller = context.Controller.GetType();
        var action = (context.ActionDescriptor as ControllerActionDescriptor)?.ActionName;
        var arguments = context.ActionArguments;
        var identityName = context.HttpContext.User.Identity?.Name ?? "Unauthenticated";

        var logger = _loggerFactory.CreateLogger(controller);
        logger.LogInformation("<{}> [{}] {}", identityName, action, arguments);
    }

    public void OnActionExecuted(ActionExecutedContext context)
    {
        // Only logging requests and not responses
    }
}