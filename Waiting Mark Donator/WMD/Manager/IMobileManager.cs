using WMD.Dto;

namespace WMD.Manager;

public interface IMobileManager
{
    StatusUpdate GetStatusUpdate(string id);

    StatusUpdate GenerateStatusUpdateForCategoryId(long id);

    Category[] GetCategories();

    void Cancel(string cancelNumber);
    void Scanned(string id);
}