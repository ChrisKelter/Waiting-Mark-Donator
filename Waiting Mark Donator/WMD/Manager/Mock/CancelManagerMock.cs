namespace WMD.Manager.Mock;

public class CancelManagerMock : ICancelManager
{
    public Task Cancel(string cancelNumber)
    {
        return Task.CompletedTask;
    }

    public Task Cancel(string cancelNumber, string id)
    {
        // Backend should check that the cancel number matches the mark with the id
        return Task.CompletedTask;
    }
}