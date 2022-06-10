using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using NUnit.Framework;
using Test.Configuration;
using WMD;
using WMD.Manager.Impl;

namespace Test;

public class Unit
{
    [Test]
    public async Task TestKeysArePresent()
    {
        await using var factory = new SeleniumWebApplicationFactory<Program>();
        using var scope = factory.Services.CreateScope();

        var config = scope.ServiceProvider.GetRequiredService<IConfiguration>();
        var m = new KeyManager(config);
        var privateKey = await m.LoadPrivateKey();
        Assert.NotNull(privateKey);
    }
}