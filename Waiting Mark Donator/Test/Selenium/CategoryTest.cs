using NUnit.Framework;
using Test.Pom;
using Test.Selenium.Configuration;
using Test.Selenium.Pom;

namespace Test.Selenium;

public class CategoryTest : SeleniumTestBase
{
    private readonly string _selectUrl = RootUrl + "/select";
    private readonly string _configUrl = RootUrl + "/config";

    [SetUp]
    public void Setup()
    {
        Driver.Navigate().GoToUrl(_configUrl);
        var configPage = new ConfigurePage(Driver, RootUrl);
        configPage.Login("selenium-test-device", "Passwd1!");
    }

    [Test]
    public void SelectFirstElement()
    {
        Driver.Navigate().GoToUrl(_selectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(0);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        waitingMarkPage.WaitForTitleDisplayed();
        Assert.AreEqual("Change of payment method (SEPA)", waitingMarkPage.GetTitle());
    }
}