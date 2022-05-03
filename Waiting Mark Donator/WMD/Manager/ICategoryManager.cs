using WMD.Dto;

namespace WMD.Manager;

public interface ICategoryManager
{
    Task<List<Category>> Load();
}