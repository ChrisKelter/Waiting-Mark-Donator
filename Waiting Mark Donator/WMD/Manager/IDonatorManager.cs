using WMD.Dto;

namespace WMD.Manager;

public interface IDonatorManager
{
    Task<StatusUpdate> GenerateStatusUpdateForCategoryId(long id);
}