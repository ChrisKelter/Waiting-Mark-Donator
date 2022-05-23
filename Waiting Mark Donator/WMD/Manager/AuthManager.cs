using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using static Microsoft.AspNetCore.Identity.PasswordVerificationResult;

namespace WMD.Manager;

public interface IAuthManager
{
    public Task<string?> GetAuthToken(string subject, string password);
}

public class AuthManager : IAuthManager
{
    private readonly IConfiguration _config;
    private readonly IKeyManager _keyManager;
    private readonly PasswordHasher<string> _hasher = new();

    public AuthManager(IConfiguration config, IKeyManager keyManager)
    {
        _config = config;
        _keyManager = keyManager;
    }

    public async Task<string?> GetAuthToken(string subject, string password)
    {
        var correct = CheckPassword(subject, password);
        if (!correct) return null;

        var issuer = _config.GetValue<string>("Jwt:Issuer");
        var audiences = _config.GetSection("Jwt:Audience").Get<List<string>>()
            .Select(a => new Claim("aud", a));
        var claims = new[] { new Claim("sub", subject) }.Concat(audiences);
        var signingCredentials = await _keyManager.GetSigningCredentials();

        var token = new JwtSecurityToken(
            issuer: issuer,
            signingCredentials: signingCredentials,
            claims: claims
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    private bool CheckPassword(string username, string password)
    {
        var validPasswordHash = _config.GetValue<string>("HashedAuthPassword") ??
                                throw new MissingFieldException("HashedAuthPassword not configured");
        // return password == validPasswordHash;
        var result = _hasher.VerifyHashedPassword(username, validPasswordHash, password);
        return result == Success;
    }
}