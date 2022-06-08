using WMD.Manager.Model;

namespace WMD.Manager;

public interface IMailManager
{
    public Task SendMail(EmailModel emailModel);
}