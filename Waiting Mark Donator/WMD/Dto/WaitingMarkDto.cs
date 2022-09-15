using Microsoft.AspNetCore.Mvc;
using WMD.Data.Model;

namespace WMD.Dto;

public record WaitingMarkDto(
    string? WaitingNumber = null,
    Dictionary<string, string>? WaitingCategory = null,
    string? CancelNumber = null,
    long? WaitingTime = null,
    string? RoomNumber = null,
    string? Status = null,
    string? Id = null
)
{
    public static ActionResult<WaitingMarkDto> FromModel(WaitingMark mark) => new WaitingMarkDto(
        mark.Number.ToString(),
        mark.Category.Name.ToDictionary(),
        mark.CancelNumber,
        mark.EstimatedReadyTime.ToUnixTimeSeconds(),
        mark.Room,
        mark.Status.ToString(),
        mark.Id.ToString()
    );
}