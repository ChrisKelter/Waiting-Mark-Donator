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
        var method = context.ActionDescriptor.DisplayName;
        var arguments = context.ActionArguments;
        _logger.LogInformation("[{}] {}", method, arguments);
    }

    public void OnActionExecuted(ActionExecutedContext context)
    {
    }
}