using NUnit.Framework;
using Test.Pom;
using Test.Selenium.Configuration;
using Test.Selenium.Pom;

namespace Test.Selenium;

public class CategoryTest : SeleniumTestBase
{
    private const string SelectUrl = RootUrl + "/select";
    private const string ConfigUrl = RootUrl + "/config";

    [SetUp]
    public void Setup()
    {
        Driver.Navigate().GoToUrl(ConfigUrl);
        var configPage = new ConfigurePage(Driver, RootUrl);
        configPage.Login("selenium-test-device", "Passwd1!");
    }

    [Test]
    public void SelectFirstElement()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(0);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        waitingMarkPage.WaitForTitleDisplayed();
        Assert.AreEqual("Change of payment method (SEPA)", waitingMarkPage.GetTitle());
    }
}