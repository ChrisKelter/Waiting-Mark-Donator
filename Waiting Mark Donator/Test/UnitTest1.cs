using NUnit.Framework;
using WMD;

namespace Test;

public class Tests
{
    [SetUp]
    public void Setup()
    {
    }

    [Test]
    public void Test1()
    {
        var forecast = new WeatherForecast { Summary = "test" };
        Assert.NotNull(forecast);
        Assert.NotNull(forecast.Summary);
        Assert.AreEqual("test", forecast.Summary);
    }
}