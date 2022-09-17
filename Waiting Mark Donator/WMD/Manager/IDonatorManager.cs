using WMD.Data.Model;

namespace WMD.Manager;

public interface IDonatorManager
{
    Task<Result<WaitingMark>> GenerateMark(Guid categoryId);
}