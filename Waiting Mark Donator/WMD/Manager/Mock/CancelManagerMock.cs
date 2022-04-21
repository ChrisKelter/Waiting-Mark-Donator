namespace WMD.Manager.Mock;

public class CancelManagerMock : ICancelManager
{
    public Task Cancel(string cancelNumber)
    {
        return Task.CompletedTask;
    }
}