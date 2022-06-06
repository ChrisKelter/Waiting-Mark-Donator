namespace WMD.Dto;

public record TokenRequest(string subject, string password);

public record TokenResponse(string token);