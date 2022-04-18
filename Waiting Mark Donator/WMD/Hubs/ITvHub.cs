namespace WMD.Hubs;

public interface ITvHub
{
    Task DisplayMessage(string message);
    Task DisplayActiveQueue(string message);
    Task DisplayWaitingQueue(string message);
}