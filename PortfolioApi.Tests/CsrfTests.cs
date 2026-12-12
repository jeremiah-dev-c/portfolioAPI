using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

namespace PortfolioApi.Tests;

public class CsrfTests : IDisposable
{
    private readonly PortfolioApiFactory _factory = new();

    public void Dispose() => _factory.Dispose();

    [Fact]
    public async Task GetCsrfToken_Geeft200MetToken()
    {
        // Arrange
        var client = _factory.CreateClient();

        // Act
        var response = await client.GetAsync("/api/security/csrf");
        var body = await response.Content.ReadFromJsonAsync<JsonElement>();

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.False(string.IsNullOrEmpty(body.GetProperty("token").GetString()));
    }

    [Fact]
    public async Task Post_ZonderCsrfToken_Geeft400()
    {
        // Arrange
        var client = _factory.CreateClientZonderCsrf();
        var body = new { email = "csrf@test.nl", password = "Test123!" };

        // Act
        var response = await client.PostAsJsonAsync("/api/auth/register", body);

        // Assert
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Post_MetCsrfToken_Geeft200()
    {
        // Arrange
        var client = _factory.CreateClient();
        var body = new { email = "csrf@test.nl", password = "Test123!" };

        // Act
        var response = await client.PostAsJsonAsync("/api/auth/register", body);

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }
}