# Hvem tømmer opvaskeren?

Et lille C#-konsolprogram til familien: **Magnus** og **Malthe** skiftes til at tømme opvaskeren. Programmet skriver dagens dato og ugedag på dansk, hvem der har vagten i dag, og de næste 7 dage.

Der er ingen hjemmeside og ingen database. De eneste navne i koden er de to fornavne.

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

Reglen ligger i `WhoEmpties` i `src/HvemTommerOpvaskeren/Opvasker.cs`. `Program.cs` skriver kun resultatet ud. `DagVagt` er én dag og ét navn.

## Sådan kører du programmet

Kræver .NET 8 SDK.

```bash
dotnet run --project src/HvemTommerOpvaskeren
```

## Sådan kører du testene

```bash
dotnet test
```

Testene ligger i `tests/HvemTommerOpvaskeren.Tests` og bruger xUnit. De tjekker konkrete datoer, at lige uger bytter, at to uger giver 7 dage til hver, og at de næste 7 dage følger samme regel.

## Filer

| Fil | Rolle |
| --- | --- |
| `HvemTommerOpvaskeren.sln` | Løsningen |
| `src/HvemTommerOpvaskeren/Program.cs` | Konsoludskriften |
| `src/HvemTommerOpvaskeren/Opvasker.cs` | Reglen |
| `src/HvemTommerOpvaskeren/DagVagt.cs` | En dag og et navn |
| `tests/HvemTommerOpvaskeren.Tests/OpvaskerTests.cs` | xUnit-tests |
