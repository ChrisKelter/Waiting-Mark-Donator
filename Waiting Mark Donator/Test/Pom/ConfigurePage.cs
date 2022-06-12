using OpenQA.Selenium;

namespace Test.Pom;

public class ConfigurePage : Pom
{
    private readonly By _alertBy = By.ClassName("alert");
    private readonly By _deviceNameBy = By.Id("deviceName");
    private readonly By _hostBy = By.Id("host");
    private readonly By _isThermalBy = By.Id("isThermal");
    private readonly By _loginButtonBy = By.Id("loginButton");
    private readonly By _logoutButtonBy = By.Id("logoutButton");
    private readonly By _passwordBy = By.Id("password");
    private readonly By _savePrinterButtonBy = By.Id("savePrinterButton");


    public ConfigurePage(IWebDriver driver, string root, string path = "config") : base(driver, $"{root}/{path}")
    {
    }

    public void Login(string deviceName, string password)
    {
        Write(_deviceNameBy, deviceName);
        Write(_passwordBy, password);
        Find(_loginButtonBy).Click();
        Find(_alertBy);
        Find(_logoutButtonBy);
    }

    public void SetPrinter(string host, bool isThermal)
    {
        Write(_hostBy, host);
        SetCheckbox(_isThermalBy, isThermal);
        Find(_savePrinterButtonBy).Click();
    }
}