using WMD.Manager.Model;
using MailKit.Net.Smtp;
using MimeKit;
using MimeKit.Text;

namespace DSCP.Manager.impl;

public class MailManager : IMailManager
{
    private readonly string _senderName;
    private readonly string _senderEmail;
    private readonly string _emailPassword;
    private readonly string _smtpHost;
    private readonly int _smtpPort;
    private readonly bool _authentication;
    private readonly string _emailUsername;
    private readonly string _emailRecipient;

    private readonly string _emailRecipientName;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public MailManager(IConfiguration configuration, IHttpContextAccessor httpContextAccessor)
    {
        _senderName = configuration["Mail:SenderName"];
        _senderEmail = configuration["Mail:SenderEmail"];
        _emailPassword = configuration["Mail:EmailPassword"];
        _smtpHost = configuration["Mail:SmtpHost"];
        _smtpPort = Convert.ToInt32(configuration["Mail:SmtpPort"]);
        _authentication = Convert.ToBoolean(configuration["Mail:Authentication"]);
        _emailUsername = configuration["Mail:EmailUsername"];
        _emailRecipient = configuration["Mail:EmailRecipient"];
        _emailRecipientName = configuration["Mail:EmailRecipientName"];
        _httpContextAccessor = httpContextAccessor;

    }

    public async Task SendMail(EmailModel emailModel)
    {
        MimeMessage mimeMessage = new MimeMessage();
        mimeMessage.From.Add(new MailboxAddress(_senderName, _senderEmail));
        mimeMessage.To.Add(new MailboxAddress(_emailRecipientName, _emailRecipient));
        mimeMessage.Subject = emailModel.Subject;
        mimeMessage.Body = new TextPart(TextFormat.Html)
        {
            Text = emailModel.Body
        };

        using var client = new SmtpClient();
        await client.ConnectAsync(_smtpHost, _smtpPort);

        // if required do authenticate using username and password
        if (_authentication) await client.AuthenticateAsync(_emailUsername, _emailPassword);

        await client.SendAsync(mimeMessage);
        await client.DisconnectAsync(true);
        client.Dispose();
    }

   
}