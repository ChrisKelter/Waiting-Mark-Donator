using WMD.Manager.Model;

namespace DSCP.Manager;

public interface IMailManager
{
    public Task SendMail(EmailModel emailModel);

}