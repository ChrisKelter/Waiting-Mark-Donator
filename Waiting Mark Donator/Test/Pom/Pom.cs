using System.Collections.ObjectModel;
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

    protected static bool AllDisplayed(params IWebElement[] elements)
    {
        return elements.All(e => e.Displayed);
    }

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

    public bool ElementDisplayed(By by)
    {
        return NullableElement(by)?.Displayed == true;
    }

    public IWebElement Find(By by)
    {
        new WebDriverWait(Driver, SeleniumTestBase.DefaultTimeOut).Until(_ => ElementDisplayed(by));
        return Driver.FindElement(by);
    }

    public ReadOnlyCollection<IWebElement>? FindAll(By by)
    {
        new WebDriverWait(Driver, SeleniumTestBase.DefaultTimeOut).Until(_ => ElementDisplayed(by));
        return Driver.FindElements(by);
    }

    public void Write(By by, string text)
    {
        var element = Find(by);
        element.Clear();
        element.SendKeys(text);
    }

    public void SetCheckbox(By by, bool select)
    {
        var element = Driver.FindElement(by);
        if (!element.Selected == select) element.Click();
    }

    public bool ContainsClass(By by, string className)
    {
        return NullableElement(by)?.GetAttribute("class")?.Split("").Contains(className) == true;
    }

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