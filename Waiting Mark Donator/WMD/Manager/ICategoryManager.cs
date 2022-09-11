using WMD.Dto;

namespace WMD.Manager;

public interface ICategoryManager
{
    Task<List<CategoryDto>> Load();

    Task<CategoryDto> Create(CategoryCreateRequest request);
}