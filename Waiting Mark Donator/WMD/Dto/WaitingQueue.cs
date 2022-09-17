namespace WMD.Dto;

public record WaitingQueue(
    string WaitingNumber,
    DateTimeOffset WaitingTime
);