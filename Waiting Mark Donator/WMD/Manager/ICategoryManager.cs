using WMD.Data.Model;
using WMD.Dto;

namespace WMD.Manager;

public interface ICategoryManager
{
    Task<List<Category>> Load();
    Task<Category?> Load(Guid id);
    Task<Result<Category>> Create(CategoryCreateRequest request);
}