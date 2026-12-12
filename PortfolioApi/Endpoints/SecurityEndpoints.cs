using Microsoft.AspNetCore.Antiforgery;

namespace PortfolioApi.Endpoints;

public static class SecurityEndpoints
{
    public static void MapSecurityEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/security").WithTags("Security");

        group.MapGet("/csrf", GetCsrfToken);
    }

    private static IResult GetCsrfToken(HttpContext context, IAntiforgery antiforgery)
    {
        var tokens = antiforgery.GetAndStoreTokens(context);
        return TypedResults.Ok(new { token = tokens.RequestToken });
    }
}