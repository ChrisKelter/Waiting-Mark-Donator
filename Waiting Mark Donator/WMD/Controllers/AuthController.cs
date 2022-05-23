using Microsoft.AspNetCore.Mvc;
using WMD.Dto;
using WMD.Manager;
using static WMD.Manager.IKeyManager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private IKeyManager _keyManager;
    private readonly IAuthManager _authManager;

    public AuthController(IKeyManager keyManager, IAuthManager authManager)
    {
        _keyManager = keyManager;
        _authManager = authManager;
    }

    [HttpPost("token")]
    public async Task<ActionResult<TokenResponse>> Token(TokenRequest tokenRequest)
    {
        var authToken = await _authManager.GetAuthToken(tokenRequest.subject, tokenRequest.password);
        if (authToken == null) return Unauthorized();
        return new TokenResponse(authToken);
    }

    [HttpGet("jwks.json")]
    public Task<JsonWebKeys> Jwks() => _keyManager.Jwks();
}