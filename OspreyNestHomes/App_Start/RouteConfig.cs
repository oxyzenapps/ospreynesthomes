using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Routing;

namespace OspreyNestHomes
{
    public class RouteConfig
    {
        public static void RegisterRoutes(RouteCollection routes)
        {
            routes.IgnoreRoute("{resource}.axd/{*pathInfo}");

            // PRETTY URL — put this FIRST
            routes.MapRoute(
                name: "FlatsLanding",
                url: "LandingPages/Flats/{Project_id}",
                defaults: new { controller = "Home", action = "flatsinglepage" },
                constraints: new { Project_id = @"\d+" }
            );

            // Optional: also accept a trailing slash
            routes.MapRoute(
                name: "FlatsLandingSlash",
                url: "LandingPages/Flats/{Project_id}/",
                defaults: new { controller = "Home", action = "flatsinglepage" },
                constraints: new { Project_id = @"\d+" }
            );

            routes.MapRoute(
                name: "BungalowsLanding",
                url: "LandingPages/Bungalows/{Project_id}",
                defaults: new { controller = "Home", action = "bungalowsinglepage" },
                constraints: new { Project_id = @"\d+" }
            );

            // Optional: also accept a trailing slash
            routes.MapRoute(
                name: "BungalowsLandingSlash",
                url: "LandingPages/Bungalows/{Project_id}/",
                defaults: new { controller = "Home", action = "bungalowsinglepage" },
                constraints: new { Project_id = @"\d+" }
            );

            // DEFAULT — keep this LAST
            routes.MapRoute(
                name: "Default",
                url: "{controller}/{action}/{id}",
                defaults: new { controller = "Home", action = "Index", id = UrlParameter.Optional }
            );
        }


    }
}
