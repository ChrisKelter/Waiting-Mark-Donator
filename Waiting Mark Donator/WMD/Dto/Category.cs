namespace WMD.Dto;

public record Category(
    long? id = null,
    Dictionary<string, string>? name = null
);