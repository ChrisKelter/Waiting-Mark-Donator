using WMD.Data.Model;

namespace WMD.Manager;

public interface IMobileManager
{
    Task<Result<WaitingMark>> GetStatusUpdate(string id);
    Task<Result> Scanned(string id);
}