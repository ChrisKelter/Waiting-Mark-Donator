using System.Security.Cryptography;
using Microsoft.IdentityModel.Tokens;

namespace WMD.Manager;

public interface IKeyManager
{
    Task<SigningCredentials> GetSigningCredentials();
    Task<string> GetPublicKey();
    Task<RsaSecurityKey> LoadPrivateKey();
}

public class KeyManager : IKeyManager
{
    private readonly string _privateKeyFile;
    private readonly string _publicKeyFile;

    public KeyManager(IConfiguration configuration)
    {
        var keyDirectory = configuration["KeyDirectory"] ??
                           throw new MissingFieldException("KeyDirectory not configured");
        _privateKeyFile = keyDirectory + "/private.pem";
        _publicKeyFile = keyDirectory + "/public.pem";
    }

    public async Task<RsaSecurityKey> LoadPrivateKey()
    {
        var rsa = RSA.Create();
        var privateKeyContent = await File.ReadAllTextAsync(_privateKeyFile);
        rsa.ImportFromPem(privateKeyContent);
        return new RsaSecurityKey(rsa);
    }

    public async Task<SigningCredentials> GetSigningCredentials() =>
        new(
            await LoadPrivateKey(),
            SecurityAlgorithms.RsaSha256
        );

    public Task<string> GetPublicKey() => File.ReadAllTextAsync(_publicKeyFile);
}