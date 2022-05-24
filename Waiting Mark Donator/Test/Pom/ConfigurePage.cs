using System;
using OpenQA.Selenium;

namespace Test.Pom;

public class ConfigurePage : Pom
{
    private readonly By _deviceName = By.Id("deviceName");
    private readonly By _password = By.Id("password");
    private readonly By _loginButton = By.Id("loginButton");
    private readonly By _logoutButton = By.Id("logoutButton");
    private By _alert = By.ClassName("alert");


    public ConfigurePage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/config")
    {
    }

    public void Login(string deviceName, string password)
    {
        NullableElement(_deviceName)!.SendKeys(deviceName);
        Console.Out.WriteLine("out");
        Console.Error.WriteLine("entered device name");
        NullableElement(_password)!.SendKeys(password);
        Console.Error.WriteLine("password");
        NullableElement(_loginButton)!.Click();
        Console.Error.WriteLine("login button clicked");
        WaitForElementDisplayed(_alert);
        var text = NullableElement(_alert)!.Text!;
        Console.Error.WriteLine("alert text: " + text);
        WaitForElementDisplayed(_logoutButton);
        Console.Error.WriteLine("successfully logged in");
        Console.Out.WriteLine("out: successfully logged in");
    }
}