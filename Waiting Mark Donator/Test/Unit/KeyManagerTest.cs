using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using NUnit.Framework;
using WMD.Manager;

namespace Test.Unit;

public class KeyManagerTest
{
    private KeyManager _keyManager = null!;

    [OneTimeSetUp]
    public void SetUp()
    {
        IConfiguration config = new ConfigurationBuilder()
            .AddJsonFile("appsettings.Development.json")
            .Build();
        _keyManager = new KeyManager(config);
    }

    [Test]
    public async Task LoadPrivateKey()
    {
        var privateKey = await _keyManager.LoadPrivateKey();
        Assert.NotNull(privateKey);
        Assert.IsNotEmpty(privateKey.KeyId);
    }

    [Test]
    public async Task LoadPublicKey()
    {
        var publicKey = await _keyManager.GetPublicKey();
        Assert.NotNull(publicKey);
        StringAssert.StartsWith("-----BEGIN PUBLIC KEY-----\n", publicKey);
        StringAssert.EndsWith("-----END PUBLIC KEY-----\n", publicKey);
    }
}