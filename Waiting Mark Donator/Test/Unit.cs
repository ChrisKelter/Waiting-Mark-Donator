using System;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using NUnit.Framework;
using Test.Configuration;
using WMD.Manager;

namespace Test;

public class Unit
{
    [Test]
    public async Task testKeysArePresent()
    {
        using var _factory = new SeleniumWebApplicationFactory<Program>();
        using var _scope = _factory.Services.CreateScope();

        var config = _scope.ServiceProvider.GetRequiredService<IConfiguration>();
        KeyManager m = new KeyManager(config);
        var privateKey = await m.LoadPrivateKey();
        Console.Out.WriteLine(privateKey.KeyId);
        Assert.NotNull(privateKey);
    }
}