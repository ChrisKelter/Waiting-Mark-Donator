using Microsoft.AspNetCore.Mvc.Filters;

namespace WMD.Filter;

public class LoggingFilter : IActionFilter
{
    private readonly ILogger<LoggingFilter> _logger;

    public LoggingFilter(ILogger<LoggingFilter> logger)
    {
        _logger = logger;
    }

    public void OnActionExecuting(ActionExecutingContext context)
    {
        var identityName = context.HttpContext.User.Identity?.Name ?? "Unauthenticated";
        var method = context.ActionDescriptor.DisplayName;
        var arguments = context.ActionArguments;
        _logger.LogInformation("<{}> [{}] {}", identityName, method, arguments);
    }

    public void OnActionExecuted(ActionExecutedContext context)
    {
    }
}