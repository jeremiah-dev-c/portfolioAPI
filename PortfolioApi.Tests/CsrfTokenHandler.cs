using System.Net.Http.Json;
using System.Text.Json;

namespace PortfolioApi.Tests;

public class CsrfTokenHandler : DelegatingHandler
{
    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request, CancellationToken cancellationToken)
    {
        if (request.Method != HttpMethod.Get && request.Method != HttpMethod.Head && request.Method != HttpMethod.Options)
        {
            var tokenRequest = new HttpRequestMessage(HttpMethod.Get, new Uri(request.RequestUri!, "/api/security/csrf"));
            var tokenResponse = await base.SendAsync(tokenRequest, cancellationToken);
            var body = await tokenResponse.Content.ReadFromJsonAsync<JsonElement>(cancellationToken);
            request.Headers.Add("X-CSRF-TOKEN", body.GetProperty("token").GetString());
        }

        return await base.SendAsync(request, cancellationToken);
    }
}