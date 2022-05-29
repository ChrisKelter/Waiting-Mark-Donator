using OpenQA.Selenium;

namespace Test.Pom;

public class ConfigurePage : Selenium.Pom.Pom
{
    private readonly By _deviceName = By.Id("deviceName");
    private readonly By _password = By.Id("password");
    private readonly By _loginButton = By.Id("loginButton");
    private readonly By _logoutButton = By.Id("logoutButton");
    private readonly By _alert = By.ClassName("alert");


    public ConfigurePage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/config")
    {
    }

    public void Login(string deviceName, string password)
    {
        NullableElement(_deviceName)!.SendKeys(deviceName);
        NullableElement(_password)!.SendKeys(password);
        NullableElement(_loginButton)!.Click();
        WaitForElementDisplayed(_alert);
        WaitForElementDisplayed(_logoutButton);
    }
}