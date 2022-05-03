using WMD.Dto;

namespace WMD.Manager.Mock;

public class DonatorManagerMock : IDonatorManager
{
    private readonly IMobileManager _mobileManager;

    public DonatorManagerMock(IMobileManager mobileManager)
    {
        _mobileManager = mobileManager;
    }

    public Task<StatusUpdate> GenerateStatusUpdateForCategoryId(long id)
    {
        var markId = $"{id}_{Guid.NewGuid()}";
        return _mobileManager.GetStatusUpdate(markId);
    }
}