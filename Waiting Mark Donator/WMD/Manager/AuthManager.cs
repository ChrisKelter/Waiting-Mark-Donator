namespace WMD.Manager;

public interface IAuthManager
{
    public Task<Result<string>> GetAuthToken(string subject, string password);
}