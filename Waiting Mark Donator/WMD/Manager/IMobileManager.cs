using WMD.Data.Model;

namespace WMD.Manager;

public interface IMobileManager
{
    Task<WaitingMark> GetStatusUpdate(string id);
    Task Scanned(string id);
}