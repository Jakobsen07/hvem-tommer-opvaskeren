# Hvem tømmer opvaskeren?

En lille Blazor-side til familien: **Magnus** og **Malthe** skiftes til at tømme opvaskeren. Siden viser dagens dato og ugedag på dansk, hvem der har vagten i dag, og de næste 7 dage.

Den kører i browseren og ligger som statiske filer. Der er ingen database. De eneste navne i koden er de to fornavne.

Når den er lagt op, findes den her: [https://jakobsen07.github.io/hvem-tommer-opvaskeren/](https://jakobsen07.github.io/hvem-tommer-opvaskeren/)

## Reglen

Fordelingen følger ugedagen, og hver anden uge bytter drengene, så søndag ikke altid er den samme.

1. Find ISO-ugenummeret med `ISOWeek.GetWeekOfYear`. Ugen starter **mandag**. Uge 1 er ugen med årets første torsdag. Det er det ugenummer, der står i en almindelig kalender.
2. I en **ulige** uge:
   - Magnus: mandag, onsdag, fredag og søndag
   - Malthe: tirsdag, torsdag og lørdag
3. I en **lige** uge bytter de.

En ulige uge giver Magnus 4 dage og Malthe 3. Den næste uge giver Magnus 3 og Malthe 4. **Over to uger får de 7 dage hver.** Et kalenderår har 365 eller 366 dage, så det kan tippe med en enkelt dag over et helt år. I 2026 er det 182 dage til Magnus og 183 til Malthe.

Eksempel, uge 1 i 2026 (ulige), mandag 29. december 2025 til søndag 4. januar:

| Dag | Hvem |
| --- | --- |
| mandag | Magnus |
| tirsdag | Malthe |
| onsdag | Magnus |
| torsdag | Malthe |
| fredag | Magnus |
| lørdag | Malthe |
| søndag | Magnus |

Uge 2 (lige) er byttet om, så søndag 11. januar er Malthe. Onsdag 9. december 2026 er uge 50, en lige uge, så det er Malthe.

Reglen ligger i `WhoEmpties` i `src/HvemTommerOpvaskeren.Core/Opvasker.cs`. Siden i `Pages/Home.razor` viser kun resultatet. Står fanen åben hen over midnat, tjekker den datoen hvert minut og skifter dag.

## Sådan kører du siden

Kræver .NET 8 SDK.

```bash
dotnet run --project src/HvemTommerOpvaskeren.Web
```

Åbn den adresse, programmet skriver, typisk `http://localhost:5132`.

## Sådan kører du testene

```bash
dotnet test
```

Testene ligger i `tests/HvemTommerOpvaskeren.Tests` og bruger xUnit. De tester den samme regel som siden viser: konkrete datoer, at lige uger bytter, at to uger giver 7 dage til hver, og at de næste 7 dage følger samme regel.

## GitHub Pages

Workflowet `.github/workflows/deploy.yml` kører, når der pushes til `main`. Det tester, udgiver Blazor-appen og lægger filerne på Pages.

Første gang skal ejeren sætte **Settings > Pages > Source** til **GitHub Actions**.

## Filer

| Fil | Rolle |
| --- | --- |
| `HvemTommerOpvaskeren.sln` | Løsningen |
| `src/HvemTommerOpvaskeren.Core/Opvasker.cs` | Reglen |
| `src/HvemTommerOpvaskeren.Core/DagVagt.cs` | En dag og et navn |
| `src/HvemTommerOpvaskeren.Web` | Blazor-siden |
| `tests/HvemTommerOpvaskeren.Tests/OpvaskerTests.cs` | xUnit-tests |
| `.github/workflows/deploy.yml` | Udgivelse til GitHub Pages |
