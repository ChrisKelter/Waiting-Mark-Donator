using System.Globalization;
using System.Linq;
using OpenQA.Selenium;

namespace Test.Pom;

public class CancelPage : Pom
{
    private readonly By _cancelSuccessBy = By.ClassName("alert-success");
    private readonly By _submitButton = By.Id("submitButton");

    public CancelPage(IWebDriver driver, string root, string path = "cancel") : base(driver, $"{root}/{path}")
    {
        Find(_submitButton);
    }

    private static By DigitButtonBy(int digit)
    {
        return By.XPath("//button[text()='" + digit + "']");
    }

    public void Cancel(string cancelNumber)
    {
        cancelNumber
            .Select(CharUnicodeInfo.GetDecimalDigitValue).ToList()
            .ForEach(ClickDigit);

        Find(_submitButton).Click();
    }

    private void ClickDigit(int digit)
    {
        Find(DigitButtonBy(digit)).Click();
    }

    public bool IsCanceled()
    {
        return NullableElement(_cancelSuccessBy)?.Displayed ?? false;
    }
}