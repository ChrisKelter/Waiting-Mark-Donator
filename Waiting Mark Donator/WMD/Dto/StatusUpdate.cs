namespace WMD.Dto;

public record StatusUpdate(
    string? WaitingNumber = null,
    Dictionary<string, string>? WaitingCategory = null,
    string? CancelNumber = null,
    long? WaitingTime = null,
    string? RoomNumber = null,
    string? Status = null,
    string? Id = null
);