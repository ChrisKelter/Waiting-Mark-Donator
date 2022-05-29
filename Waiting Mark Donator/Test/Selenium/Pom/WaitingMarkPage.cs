using OpenQA.Selenium;

namespace Test.Selenium.Pom;

public class WaitingMarkPage : Selenium.Pom.Pom
{
    private readonly IWebElement _waitingmarkTitle;
    private readonly By _waitingmarkTitleBy = By.ClassName("waitingmark_title");

    public WaitingMarkPage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/waitingmark{path}")
    {
        WaitForElementDisplayed(_waitingmarkTitleBy);
        _waitingmarkTitle = _driver.FindElement(_waitingmarkTitleBy);
    }

    public void WaitForTitleDisplayed()
    {
        WaitForElementDisplayed(_waitingmarkTitleBy);
    }

    public string GetTitle()
    {
        return _waitingmarkTitle.Text;
    }
}