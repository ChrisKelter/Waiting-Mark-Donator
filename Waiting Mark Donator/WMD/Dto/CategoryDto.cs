using WMD.Data.Model;

namespace WMD.Dto;

public record CategoryDto(
    string Id,
    Dictionary<string, string> Name
)
{
    public static CategoryDto FromModel(Category model)
    {
        return new CategoryDto(
            model.Id.ToString(),
            model.Name.ToDictionary()
        );
    }
}

public record CategoryCreateRequest(
    Dictionary<string, string> Name
);