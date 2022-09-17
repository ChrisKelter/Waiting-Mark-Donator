using WMD.Data.Model;

namespace WMD.Manager.Mock;

public class DonatorManagerMock : IDonatorManager
{
    private readonly IMobileManager _mobileManager;

    public DonatorManagerMock(IMobileManager mobileManager)
    {
        _mobileManager = mobileManager;
    }

    public async Task<Result<WaitingMark>> GenerateMark(Guid id)
    {
        var markId = $"{id}_{Guid.NewGuid()}";
        return await _mobileManager.GetStatusUpdate(markId);
    }
}