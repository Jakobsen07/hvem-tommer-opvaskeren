using System.Globalization;
using Microsoft.AspNetCore.Components.Web;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using HvemTommerOpvaskeren.Web;

var builder = WebAssemblyHostBuilder.CreateDefault(args);
builder.RootComponents.Add<App>("#app");
builder.RootComponents.Add<HeadOutlet>("head::after");

// Ugedag og måned skal skrives på dansk.
var dansk = new CultureInfo("da-DK");
CultureInfo.DefaultThreadCurrentCulture = dansk;
CultureInfo.DefaultThreadCurrentUICulture = dansk;

await builder.Build().RunAsync();
