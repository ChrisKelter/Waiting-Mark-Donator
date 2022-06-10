using System.Linq;
using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;

namespace Test.Pom;

public abstract class Pom
{
    protected readonly IWebDriver Driver;
    protected readonly string Url;

    protected Pom(IWebDriver driver, string url)
    {
        Url = url;
        Driver = driver;

        new WebDriverWait(driver, SeleniumTestBase.DefaultTimeOut)
            .Until(webDriver => webDriver.Url.StartsWith(Url));

        WaitForReadyState();
    }

    protected void WaitForReadyState()
    {
        new WebDriverWait(Driver, SeleniumTestBase.DefaultTimeOut).Until(executor =>
            ((IJavaScriptExecutor) executor)
            .ExecuteScript("return document.readyState")
            .Equals("complete"));
    }

    protected static bool AllDisplayed(params IWebElement[] elements) => elements.All(e => e.Displayed);

    public IWebElement? NullableElement(By by)
    {
        try
        {
            return Driver.FindElement(by);
        }
        catch (NoSuchElementException)
        {
            return null;
        }
    }

    public bool ElementDisplayed(By by) => NullableElement(by)?.Displayed == true;

    public void WaitForElementDisplayed(By by) =>
        new WebDriverWait(Driver, SeleniumTestBase.DefaultTimeOut).Until(_ => ElementDisplayed(by));

    public bool MessageElementCheck(By by, string? summary = null, string? detail = null)
    {
        var msgEl = NullableElement(by);

        var detailBy = By.ClassName("p-message-detail");
        var summaryBy = By.ClassName("p-message-summary");

        var detailMatches = detail == null || msgEl?.FindElement(detailBy)?.Text == detail;
        var summaryMatches = summary == null || msgEl?.FindElement(summaryBy)?.Text == summary;
        return detailMatches && summaryMatches;
    }
}