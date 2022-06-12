using System;
using Microsoft.Extensions.DependencyInjection;
using NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using Test.Configuration;
using WMD;

namespace Test;

public abstract class SeleniumTestBase
{
    protected const string RootUrl = "https://localhost:44438";
    public static readonly TimeSpan DefaultTimeOut = TimeSpan.FromSeconds(16);
    private AngularClient _angularClient = null!;
    private SeleniumWebApplicationFactory<Program> _factory = null!;
    private MockPrinterServer _mockPrinterServer = null!;
    private IServiceScope _scope = null!;
    protected WebDriver Driver = null!;
    protected string PrinterUrl => _mockPrinterServer.Url;

    [OneTimeSetUp]
    public void OneTimeSetUp()
    {
        _factory = new SeleniumWebApplicationFactory<Program>();
        _scope = _factory.Services.CreateScope();
        _angularClient = new AngularClient();
        _angularClient.Start().Wait();
        _mockPrinterServer = new MockPrinterServer();
        TestContext.Error.WriteLine(_factory.CreateClient().BaseAddress);

        SetupWebDriver();
    }

    [OneTimeTearDown]
    public void OneTimeTearDown()
    {
        Driver.Quit();
        _scope.Dispose();
        _factory.Dispose();
        _angularClient.Dispose();
        _mockPrinterServer.Dispose();
    }

    [SetUp]
    public virtual void SetupTest()
    {
        // scope has to be created because we have deleted the database with the old scope.
        _scope = _factory.Services.CreateScope();
    }

    private void SetupWebDriver()
    {
        const string language = "en";
        // in CI we only need a headless browser and we have to specify the path of the selenium driver
        if (Environment.GetEnvironmentVariable("CI") == "true")
        {
            const string driverPath = "/usr/local/bin";
            const string driverExecutableFileName = "chromedriver";
            var service = ChromeDriverService.CreateDefaultService(driverPath, driverExecutableFileName);

            var chromeOptions = new ChromeOptions();
            chromeOptions.AddArgument("headless"); // no gui
            chromeOptions.AddArgument("no-sandbox"); // allow running as root
            chromeOptions.AddArgument("ignore-certificate-errors"); // don't have to install the dotnet test certificate

            chromeOptions.AddArgument("lang=" + language);
            chromeOptions.AddUserProfilePreference("intl.accept_languages", language);

            // prevent chrome from crashing
            chromeOptions.AddArgument("single-process");
            chromeOptions.AddArgument("disable-gpu");

            // longer timeout, because university gitlab sometimes takes a while to launch chrome and chromedriver
            Driver = new ChromeDriver(service, chromeOptions, TimeSpan.FromSeconds(30));
        }
        else
        {
            var chromeOptions = new ChromeOptions();
            chromeOptions.AddArgument("allow-insecure-localhost");
            chromeOptions.AddUserProfilePreference("intl.accept_languages", language);
            Driver = new ChromeDriver(chromeOptions);
        }
    }

    [TearDown]
    public void TearDownTest()
    {
        ResetWebDriverState();
    }

    private void ResetWebDriverState()
    {
        Driver.Manage().Cookies.DeleteAllCookies();
        Driver.ExecuteScript("try{window?.localStorage?.clear()}catch(e){}");
        Driver.ExecuteScript("try{window?.sessionStorage?.clear()}catch(e){}");
    }
}