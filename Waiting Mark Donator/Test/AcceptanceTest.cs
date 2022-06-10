using NUnit.Framework;
using Test.Pom;

namespace Test;

public class AcceptanceTest : SeleniumTestBase
{
    private const int WaitingCategory = 1;
    private const int ReadyCategory = 2;
    private const string SelectUrl = RootUrl + "/select";
    private const string ConfigUrl = RootUrl + "/config";

    [SetUp]
    public void Setup()
    {
        Driver.Navigate().GoToUrl(ConfigUrl);
        var configPage = new ConfigurePage(Driver, RootUrl);
        configPage.Login("selenium-test-device", "Passwd1!");
        configPage.SetPrinter(PrinterUrl, true);
    }

    /*
     * Scenario 1: Retrieving paper waiting mark
     * When: the user has selected a category
     * And: has clicked on retrieve paper waiting mark
     * Then: print a paper waiting mark
     * And: the user is redirected to the select page
     */
    [Test]
    public void RetrievePaperWaitingMark()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(WaitingCategory);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        waitingMarkPage.PrintMark();

        var afterPrint = new CategoryPage(Driver, RootUrl);
        Assert.IsNotNull(afterPrint);
    }


    /*
     * Scenario 2: Retrieving waiting mark electronically
     * When: the user has selected a category
     * Then: display QR code that can be scanned
     * And: QR code leads to webview displaying number
     */
    [Test]
    public void RetrieveMobileWaitingMark()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(WaitingCategory);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        var waitingNumber = waitingMarkPage.GetWaitingNumber();
        waitingMarkPage.ScanQr();

        var mobilePage = new MobilePage(Driver, RootUrl);
        var mobileWaitingNumber = mobilePage.GetWaitingNumber();
        Assert.IsNotNull(mobileWaitingNumber);
        Assert.AreEqual(waitingNumber, mobileWaitingNumber);
    }

    /*
     * Scenario 3a: Cancelling waiting list entry
     * Given: that the customer has received a waiting mark electronically
     * When: The user clicks on cancel my number in the webview
     * Then: Waiting mark entry is deleted
     * And: webview shows deletion successful  
     */
    [Test]
    public void CancelMobileMark()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(WaitingCategory);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        waitingMarkPage.ScanQr();

        var mobilePage = new MobilePage(Driver, RootUrl);
        mobilePage.Cancel();
        Assert.IsTrue(mobilePage.IsCanceled());
    }


    /*
     * Scenario 3b: Canceling waiting list entry
     * Given: that the customer has received a waiting physically as a paper
     * When: The user enters cancellation number (like a password) in the terminal
     * Then: Waiting mark entry is deleted
     * And: webview shows deletion successful 
     */
    [Test]
    public void CancelPaperMark()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(WaitingCategory);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        var cancelNumber = waitingMarkPage.GetCancelNumber();
        waitingMarkPage.PrintMark();

        categoryPage.WaitForButtonsDisplayed();
        categoryPage.OpenCancel();

        var cancelPage = new CancelPage(Driver, RootUrl);
        cancelPage.Cancel(cancelNumber);

        Assert.IsTrue(cancelPage.IsCanceled());
    }

    /**
     * Scenario 4: Next up
     * Given: that the customer has received a waiting mark electronically or physically as a paper
     * When: The employee clicks that he or she is ready to take on a new customer
     * And: on mobile the user is notified
     */
    [Test]
    public void NextUpMobile()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(ReadyCategory);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        Assert.IsTrue(waitingMarkPage.IsReady());
    }

    /**
     * Scenario 5: Estimated waiting time (Paper)
     * Given: that the customer has received a printed waiting mark
     * Then: The waiting time is displayed on the screen
     */
    [Test]
    public void EstimatedTimePaper()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(WaitingCategory);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        var estimatedTime = waitingMarkPage.GetEstimatedTime();
        Assert.IsNotNull(estimatedTime);
    }

    /**
     * Scenario 6: Estimated waiting time (Web)
     * Given: that the customer has received a waiting mark electronically 
     * Then: The waiting time is displayed on the webview
     */
    [Test]
    public void EstimatedTimeMobile()
    {
        Driver.Navigate().GoToUrl(SelectUrl);
        var categoryPage = new CategoryPage(Driver, RootUrl);
        categoryPage.WaitForButtonsDisplayed();
        categoryPage.SelectCategoryByIndex(WaitingCategory);

        var waitingMarkPage = new WaitingMarkPage(Driver, RootUrl);
        waitingMarkPage.ScanQr();

        var mobilePage = new MobilePage(Driver, RootUrl);
        var estimatedTime = mobilePage.GetEstimatedTime();
        Assert.IsNotNull(estimatedTime);
    }
}