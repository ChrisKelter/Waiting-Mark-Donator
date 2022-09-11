using WMD.Dto;

namespace WMD.Manager;

public interface IDonatorManager
{
    Task<StatusUpdate> GenerateMark(Guid categoryId);
}