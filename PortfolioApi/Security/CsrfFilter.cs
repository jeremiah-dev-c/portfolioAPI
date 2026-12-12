using Microsoft.AspNetCore.Antiforgery;

namespace PortfolioApi.Security;

public class CsrfFilter(IAntiforgery antiforgery) : IEndpointFilter
{
    public async ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext context, EndpointFilterDelegate next)
    {
        var request = context.HttpContext.Request;
        
        if (HttpMethods.IsGet(request.Method) || HttpMethods.IsHead(request.Method) ||
            HttpMethods.IsOptions(request.Method) || HttpMethods.IsTrace(request.Method))
        {
            return await next(context);
        }

        try
        {
            await antiforgery.ValidateRequestAsync(context.HttpContext);
        }
        catch (AntiforgeryValidationException)
        {
            return TypedResults.BadRequest(new
            {
                errors = new { csrf = new[] { "Het beveiligingstoken ontbreekt of klopt niet. Ververs de pagina en probeer het opnieuw." } }
            });
        }

        return await next(context);
    }
}