using System.Security.Cryptography;
using Microsoft.IdentityModel.Tokens;
using static WMD.Manager.IKeyManager;

namespace WMD.Manager;

public interface IKeyManager
{
    Task GenerateIfNeeded();
    Task<SigningCredentials> GetSigningCredentials();
    Task<JsonWebKeys> Jwks();
    public RsaSecurityKey LoadPrivateKey();

    record JsonWebKeys(JsonWebKey[] keys);
}

public class KeyManager : IKeyManager
{
    private readonly string _keyDirectory;
    private readonly string _privateKeyFile;
    private readonly string _publicKeyFile;

    public KeyManager(IConfiguration configuration)
    {
        _keyDirectory = configuration["KeyDirectory"] ??
                        throw new MissingFieldException("KeyDirectory not configured");
        _privateKeyFile = _keyDirectory + "/private.key";
        _publicKeyFile = _keyDirectory + "/public.key";
    }

    public async Task GenerateIfNeeded()
    {
        if (File.Exists(_privateKeyFile) && File.Exists(_publicKeyFile))
        {
            Console.WriteLine("Key pair already exists");
            return;
        }

        if (!Directory.Exists(_keyDirectory))
            Directory.CreateDirectory(_keyDirectory);

        var (privateKey, publicKey) = CreateKeyPair();
        await File.WriteAllTextAsync(_privateKeyFile, privateKey);
        await File.WriteAllTextAsync(_publicKeyFile, publicKey);
        Console.WriteLine("Key pair generated");
    }

    private static (string privateKey, string publicKey) CreateKeyPair()
    {
        using var rsa = RSA.Create();
        var privateKey = Convert.ToBase64String(rsa.ExportRSAPrivateKey());
        var publicKey = Convert.ToBase64String(rsa.ExportRSAPublicKey());
        return (privateKey, publicKey);
    }

    public RsaSecurityKey LoadPrivateKey()
    {
        var rsa = RSA.Create();
        var privateKeyContent = File.ReadAllText(_privateKeyFile);
        rsa.ImportRSAPrivateKey(Convert.FromBase64String(privateKeyContent), out _);
        return new RsaSecurityKey(rsa);
    }

    public async Task<SigningCredentials> GetSigningCredentials() => new(
        key: LoadPrivateKey(),
        algorithm: SecurityAlgorithms.RsaSha256Signature
    );

    public async Task<JsonWebKeys> Jwks()
    {
        var key = JsonWebKeyConverter.ConvertFromRSASecurityKey(LoadPrivateKey());
        return new JsonWebKeys(new[] { key });
    }
}