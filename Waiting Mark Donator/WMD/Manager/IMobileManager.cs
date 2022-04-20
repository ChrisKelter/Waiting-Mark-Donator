using WMD.Dto;

namespace WMD.Manager;

public interface IMobileManager
{
    StatusUpdate GetStatusUpdate(string id);

    string[] GetCategories();

    void Cancel(string cancelNumber);
}