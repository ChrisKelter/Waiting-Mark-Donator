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
        var waitTime = TimeSpan.FromSeconds(_r.Next(60 * 15));
        return new WaitingQueue(
            _r.Next(100, 1000).ToString(),
            DateTime.Now.Add(waitTime)
        );
    }

    public Task<IList<ActiveQueue>> GetActiveQueues()
    {
        var n = _r.Next(10);
        return Task.FromResult<IList<ActiveQueue>>(Enumerable.Range(0, n).Select(_ => GenerateActiveQueue()).ToList());
    }

    public Task<IList<WaitingQueue>> GetWaitingQueues()
    {
        var n = _r.Next(100);
        return Task.FromResult<IList<WaitingQueue>>(Enumerable.Range(0, n).Select(_ => GenerateWaitingQueue())
            .ToList());
    }
}