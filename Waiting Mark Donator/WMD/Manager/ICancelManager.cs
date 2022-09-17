namespace WMD.Manager;

public interface ICancelManager
{
    // Authenticated Cancel doesn't need to provide id, because the donator is trusted
    Task<Result> Cancel(string cancelNumber);

    // Unauthenticated Cancel needs to provide id, because it might get brute forced
    Task<Result> Cancel(string cancelNumber, string id);
}