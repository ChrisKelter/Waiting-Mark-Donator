namespace WMD.Manager;

public interface ICancelManager
{
    Task Cancel(string cancelNumber);
}