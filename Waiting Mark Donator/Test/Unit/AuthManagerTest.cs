using System.IdentityModel.Tokens.Jwt;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using NUnit.Framework;
using WMD.Manager;

namespace Test.Unit;

public class AuthManagerTest
{
    private AuthManager _authManager = null!;
    private TokenValidationParameters _tokenValidationParameters = null!;
    private const string CorrectPassword = "Passwd1!";

    [OneTimeSetUp]
    public void SetUp()
    {
        IConfiguration config = new ConfigurationBuilder()
            .AddJsonFile("appsettings.Development.json")
            .Build();
        var keyManager = new KeyManager(config);
        _authManager = new AuthManager(config, keyManager);
        _tokenValidationParameters = new TokenValidationParameters
        {
            ValidIssuer = config["ValidIssuer"],
            ValidAudience = config["ValidAudience"],
            IssuerSigningKey = keyManager.LoadPrivateKey().Result,
            ValidateLifetime = false,
        };
    }

    [TestCase(CorrectPassword)]
    public async Task LoginSuccess(string password)
    {
        var authToken = await _authManager.GetAuthToken("test", password);

        // verify that the token is valid
        Assert.NotNull(authToken);

        var claimsPrincipal = new JwtSecurityTokenHandler().ValidateToken(authToken, _tokenValidationParameters, out _);
        Assert.IsNotNull(claimsPrincipal);
    }

    [TestCase("")]
    [TestCase(CorrectPassword + CorrectPassword)]
    public async Task LoginFail(string password)
    {
        var authToken = await _authManager.GetAuthToken("test", password);
        Assert.Null(authToken);
    }
}