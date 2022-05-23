using NUnit.Framework;
using Test.Pom;

namespace Test;

public class CategoryTest : SeleniumTestBase
{
    private readonly string _selectUrl;

    public CategoryTest()
    {
        _selectUrl = RootUrl + "/select";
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
        Assert.AreEqual("Change of payment method (SEPA mandate)/schedule of payments", waitingMarkPage.GetTitle());
    }
}