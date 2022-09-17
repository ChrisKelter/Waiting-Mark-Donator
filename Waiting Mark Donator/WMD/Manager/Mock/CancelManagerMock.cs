using static WMD.Manager.ResultExtensions;

namespace WMD.Manager.Mock;

public class CancelManagerMock : ICancelManager
{
    public Task<Result> Cancel(string cancelNumber)
    {
        return Task.FromResult<Result>(Success());
    }

    public Task<Result> Cancel(string cancelNumber, string id)
    {
        // Backend should check that the cancel number matches the mark with the id
        return Task.FromResult<Result>((Success()));
    }
}