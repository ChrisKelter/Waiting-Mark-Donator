using OpenQA.Selenium;

namespace Test.Pom;

public class MobilePage : Pom
{
    private readonly By _cancelButtonBy = By.Id("cancelButton");
    private readonly By _cancelSuccessBy = By.Id("cancelSuccess");
    private readonly By _confirmButtonBy = By.Id("confirm-button");
    private readonly By _estimatedTimeBy = By.Id("estimatedTime");
    private readonly By _waitingNumberBy = By.ClassName("waitingNumber");


    public MobilePage(IWebDriver driver, string root, string path = "mobile") : base(driver, $"{root}/{path}")
    {
        Find(_waitingNumberBy);
    }

    public string GetWaitingNumber()
    {
        return Find(_waitingNumberBy).Text;
    }

    public void Cancel()
    {
        Find(_cancelButtonBy).Click();
        Find(_confirmButtonBy).Click();
    }

    public bool IsCanceled()
    {
        return Find(_cancelSuccessBy).Displayed;
    }

    public string GetEstimatedTime()
    {
        return Find(_estimatedTimeBy).Text;
    }
}