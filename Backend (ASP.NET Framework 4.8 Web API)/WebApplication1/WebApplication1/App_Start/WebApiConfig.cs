using System.Net.Http.Headers;
using System.Web.Http;
using System.Web.Http.Cors;
using Newtonsoft.Json;

namespace WebApplication1
{
    public static class WebApiConfig
    {
        public static void Register(HttpConfiguration config)
        {
            // ==================== CORS ====================
            var cors = new EnableCorsAttribute("*", "*", "*");
            config.EnableCors(cors);

            // ==================== RUTAS ====================
            config.MapHttpAttributeRoutes();

            config.Routes.MapHttpRoute(
                name: "DefaultApi",
                routeTemplate: "api/{controller}/{id}",
                defaults: new { id = RouteParameter.Optional }
            );

            // ==================== FORZAR RESPUESTAS EN JSON ====================

            // Elimina el soporte para XML
            config.Formatters.XmlFormatter.SupportedMediaTypes.Clear();

            // Devuelve JSON incluso cuando el navegador solicita text/html
            config.Formatters.JsonFormatter.SupportedMediaTypes.Add(
                new MediaTypeHeaderValue("text/html")
            );

            // Configuración de Newtonsoft.Json
            config.Formatters.JsonFormatter.SerializerSettings.ReferenceLoopHandling =
                ReferenceLoopHandling.Ignore;

            config.Formatters.JsonFormatter.SerializerSettings.Formatting =
                Formatting.Indented;

            config.Formatters.JsonFormatter.UseDataContractJsonSerializer = false;
        }
    }
}