using OpenQA.Selenium;

namespace Test.Pom;

public class WaitingMarkPage : Pom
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