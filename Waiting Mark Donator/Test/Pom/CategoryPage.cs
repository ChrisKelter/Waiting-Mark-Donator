using System.Linq;
using OpenQA.Selenium;

namespace Test.Pom;

public class CategoryPage : Pom
{
    private readonly By _cancelButtonBy = By.Id("cancelButton");
    private readonly By _categoryButtonsByClassName = By.ClassName("hyphens");

    public CategoryPage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/select{path}")
    {
    }

    public void WaitForButtonsDisplayed()
    {
        Find(_categoryButtonsByClassName);
    }

    public void SelectCategoryByText(string text)
    {
        var buttons = FindAll(_categoryButtonsByClassName);
        if (buttons is null) return;

        var button = buttons.First(b => b.Text == text);
        button?.Click();
    }

    public void SelectCategoryByIndex(int index)
    {
        var buttons = FindAll(_categoryButtonsByClassName);
        buttons?[index].Click();
    }

    public void OpenCancel()
    {
        Find(_cancelButtonBy).Click();
    }
}