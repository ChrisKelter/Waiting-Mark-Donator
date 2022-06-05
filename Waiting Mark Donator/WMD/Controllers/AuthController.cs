using Microsoft.AspNetCore.Mvc;
using WMD.Dto;
using WMD.Manager;

namespace WMD.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthManager _authManager;
    private readonly IKeyManager _keyManager;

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

    [HttpGet("public.pem")]
    public Task<string> PublicKey() => _keyManager.GetPublicKey();
}