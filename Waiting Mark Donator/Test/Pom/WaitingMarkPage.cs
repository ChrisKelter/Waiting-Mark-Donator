using System;
using OpenQA.Selenium;

namespace Test.Pom;

public class WaitingMarkPage : Pom
{
    private By _waitingmarkTitleBy = By.ClassName("waitingmark_title");
    private readonly IWebElement _waitingmarkTitle;

    public WaitingMarkPage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/waitingmark{path}")
    {
        WaitForElementDisplayed(_waitingmarkTitleBy);
        _waitingmarkTitle = _driver.FindElement(_waitingmarkTitleBy);

    }
    
    public void WaitForTitleDisplayed() => WaitForElementDisplayed(_waitingmarkTitleBy);

    public bool CheckTitle(string title)
    {
        return _waitingmarkTitle.Text == title;
    }
}