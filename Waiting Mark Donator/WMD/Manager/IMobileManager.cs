using WMD.Dto;

namespace WMD.Manager;

public interface IMobileManager
{
    Task<StatusUpdate> GetStatusUpdate(string id);
    Task Scanned(string id);
}