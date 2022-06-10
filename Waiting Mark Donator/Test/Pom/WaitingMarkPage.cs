using OpenQA.Selenium;

namespace Test.Pom;

public class WaitingMarkPage : Pom
{
    private readonly By _cancelNumberBy = By.Id("cancelNumber");
    private readonly By _estimatedTimeBy = By.Id("estimatedTime");
    private readonly By _printButtonBy = By.Id("printButton");
    private readonly By _qrBy = By.CssSelector("qrcode canvas");
    private readonly By _readyMessageBy = By.Id("readyMessage");
    private readonly By _waitingmarkTitleBy = By.ClassName("waitingmark_title");
    private readonly By _waitingNumberBy = By.Id("waitingNumber");

    public WaitingMarkPage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/waitingmark{path}")
    {
        Find(_waitingmarkTitleBy);
    }

    public string GetTitle() => Find(_waitingmarkTitleBy).Text;

    public void PrintMark() => Find(_printButtonBy).Click();

    public string GetWaitingNumber() => Find(_waitingNumberBy).Text;

    public string GetCancelNumber() => Find(_cancelNumberBy).Text;

    public bool IsReady() => NullableElement(_readyMessageBy)?.Displayed ?? false;

    public string GetEstimatedTime() => Find(_estimatedTimeBy).Text;

    public void ScanQr()
    {
        var qrLink = Find(_qrBy).GetAttribute("aria-label")!;
        Driver.Navigate().GoToUrl(qrLink);
    }
}