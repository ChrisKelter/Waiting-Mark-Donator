using System.Linq;
using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using Test.Selenium.Configuration;

namespace Test.Selenium.Pom;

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

    protected IWebElement? NullableElement(By by)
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

    protected bool ElementDisplayed(By by) => NullableElement(by)?.Displayed == true;

    public void WaitForElementDisplayed(By by) =>
        new WebDriverWait(Driver, SeleniumTestBase.DefaultTimeOut).Until(_ => ElementDisplayed(by));

    public bool MessageElementCheck(By by, string summary = "", string detail = "")
    {
        var msgEl = NullableElement(by);
        var eval = true;
        if (string.IsNullOrEmpty(detail))
        {
            var detailElement = msgEl?.FindElement(By.ClassName("p-message-detail"));
            eval = detailElement?.Text == detail;
        }

        if (string.IsNullOrEmpty(summary)) return eval;

        var summaryElement = msgEl?.FindElement(By.ClassName("p-message-summary"));
        eval = summaryElement?.Text == summary;

        return eval;
    }
}