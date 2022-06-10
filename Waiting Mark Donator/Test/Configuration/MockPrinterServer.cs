using System;
using WireMock.RequestBuilders;
using WireMock.ResponseBuilders;
using WireMock.Server;
using WireMock.Settings;
using WireMock.Types;

namespace Test.Configuration;

// Simple mock server that just accepts every request and returns OK
public sealed class MockPrinterServer : IDisposable
{
    private readonly WireMockServer _server;

    public MockPrinterServer()
    {
        _server = WireMockServer.Start(new WireMockServerSettings
        {
            CorsPolicyOptions = CorsPolicyOptions.AllowAll
        });

        _server
            .Given(Request.Create().WithPath("/*").UsingAnyMethod())
            .RespondWith(
                Response.Create()
                    .WithStatusCode(200)
                    .WithBody("")
            );
    }

    public string Url => _server.Url ?? throw new Exception("Server has no url");

    public void Dispose() => _server.Dispose();
}