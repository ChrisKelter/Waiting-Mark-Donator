using Microsoft.IdentityModel.Tokens;

namespace WMD.Manager;

public interface IKeyManager
{
    Task<SigningCredentials> GetSigningCredentials();
    Task<string> GetPublicKey();
    Task<RsaSecurityKey> LoadPrivateKey();
}