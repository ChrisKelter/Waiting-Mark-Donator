using WMD.Dto;

namespace WMD.Manager.Mock;

public class TvManagerMock : ITvManager
{
    private readonly Random _r = new();

    private ActiveQueue GenerateActiveQueue()
    {
        return new ActiveQueue(
            _r.Next(100, 1000).ToString(),
            _r.Next(200, 300).ToString()
        );
    }

    private WaitingQueue GenerateWaitingQueue()
    {
        var waitTime = TimeSpan.FromSeconds(_r.Next(60 * 3));
        return new WaitingQueue(
            _r.Next(100, 1000).ToString(),
            (DateTimeOffset.Now + waitTime).ToUnixTimeSeconds()
            );
    }
    public IList<ActiveQueue> GetActiveQueues()
    {
        var n = _r.Next(100);
        return Enumerable.Range(0, n).Select(i => GenerateActiveQueue()).ToList();
    }

    public IList<WaitingQueue> GetWaitingQueues()
    {
        var n = _r.Next(100);
        return Enumerable.Range(0, n).Select(i => GenerateWaitingQueue()).ToList();
    }
}