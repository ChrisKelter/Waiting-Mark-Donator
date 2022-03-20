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
        var forecast = new WeatherForecast();
        Assert.NotNull(forecast);
    }
}