# Hvem tømmer opvaskeren?

En lille hjemmeside til familien. Magnus og Malthe skiftes til at tømme opvaskeren, og siden viser, hvem der har tur i dag og de næste 7 dage.

Prøv den her: https://jakobsen07.github.io/hvem-tommer-opvaskeren/

## Reglen

- I ulige uger har Magnus mandag, onsdag, fredag og søndag. Malthe har tirsdag, torsdag og lørdag.
- I lige uger bytter de.

Over to uger får de 7 dage hver.

## Sådan er den lavet

- Hjemmesiden er skrevet i C# med Blazor. Det betyder, at C#-koden kører direkte i browseren.
- Reglen ligger i `src/HvemTommerOpvaskeren.Core/Opvasker.cs`.
- Reglen er testet med xUnit (`tests/HvemTommerOpvaskeren.Tests`).
- Siden ligger gratis på GitHub Pages og bliver opdateret automatisk, når der kommer ny kode.

## Kør den selv

Du skal have .NET 8 installeret.

    dotnet run --project src/HvemTommerOpvaskeren.Web
    dotnet test
