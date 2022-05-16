using System.Linq;
using OpenQA.Selenium;

namespace Test.Pom;

public class CategoryPage : Pom
{
    private By _categoryButtonsByClassName = By.ClassName("hyphens");
    
    public CategoryPage(IWebDriver driver, string root, string path = "") : base(driver, $"{root}/select{path}")
    {
    }
    
    public void WaitForButtonsDisplayed() => WaitForElementDisplayed(_categoryButtonsByClassName);

    public void SelectCategoryByText(string text)
    {
        var buttons = _driver.FindElements(_categoryButtonsByClassName);
        if (buttons is not null)
        {
            var button = buttons.First(b => b.Text == text);
            if (button is not null)
            {
                button.Click();
            }
        }
        
    }

    public void SelectCategoryByIndex(int index)
    {
        var buttons = _driver.FindElements(_categoryButtonsByClassName);
        if (buttons is not null)
        {
            buttons[index].Click();
        }
    }
}