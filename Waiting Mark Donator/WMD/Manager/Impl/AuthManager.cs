using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.AspNetCore.Identity;

namespace WMD.Manager.Impl;

public class AuthManager : IAuthManager
{
    private readonly IConfiguration _config;
    private readonly PasswordHasher<string> _hasher = new();
    private readonly IKeyManager _keyManager;

    public record InvalidPasswordError() : ErrorResult<string>("Team name must not be empty");

    public AuthManager(IConfiguration config, IKeyManager keyManager)
    {
        _config = config;
        _keyManager = keyManager;
    }

    public async Task<Result<string>> GetAuthToken(string subject, string password)
    {
        var correct = CheckPassword(subject, password);
        if (!correct) return new InvalidPasswordError();
        var token = await GenerateToken(subject);
        return ResultExtensions.Success(token);
    }

    private async Task<string> GenerateToken(string subject)
    {
        var issuer = _config["Jwt:Issuer"];
        var audiences = _config.GetSection("Jwt:Audience").Get<List<string>>()
            .Select(a => new Claim("aud", a));
        var claims = new[] { new Claim("sub", subject) }.Concat(audiences);
        var signingCredentials = await _keyManager.GetSigningCredentials();

        var token = new JwtSecurityToken(
            issuer,
            signingCredentials: signingCredentials,
            claims: claims
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    private bool CheckPassword(string username, string password)
    {
        var validPasswordHash = _config.GetValue<string>("HashedAuthPassword") ??
                                throw new MissingFieldException("HashedAuthPassword not configured");
        var result = _hasher.VerifyHashedPassword(username, validPasswordHash, password);
        return result == PasswordVerificationResult.Success;
    }
}