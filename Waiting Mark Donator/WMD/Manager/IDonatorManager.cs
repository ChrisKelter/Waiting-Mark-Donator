using WMD.Data.Model;

namespace WMD.Manager;

public interface IDonatorManager
{
    Task<WaitingMark> GenerateMark(Guid categoryId);
}