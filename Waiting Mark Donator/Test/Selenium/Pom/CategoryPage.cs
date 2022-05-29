using System.Linq;
using OpenQA.Selenium;

namespace Test.Selenium.Pom;

public class CategoryPage : Pom
{
    private readonly By _categoryButtonsByClassName = By.ClassName("hyphens");

    public CategoryPage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/select{path}")
    {
    }

    public void WaitForButtonsDisplayed() => WaitForElementDisplayed(_categoryButtonsByClassName);

    public void SelectCategoryByText(string text)
    {
        var buttons = Driver.FindElements(_categoryButtonsByClassName);
        if (buttons is null) return;

        var button = buttons.First(b => b.Text == text);
        button.Click();
    }

    public void SelectCategoryByIndex(int index)
    {
        var buttons = Driver.FindElements(_categoryButtonsByClassName);
        buttons?[index].Click();
    }
}