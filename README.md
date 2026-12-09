# Hvem tømmer opvaskeren?

En lille statisk side til familien: **Magnus** og **Malthe** skiftes til at tømme opvaskeren. Siden viser dagens dato og ugedag på dansk, hvem der har vagten i dag, og de næste 7 dage.

Der er ingen backend, ingen build og ingen pakker. Siden kan lægges direkte på GitHub Pages. Den gemmer ingenting og sender ingen data videre. De eneste navne i koden er de to fornavne.

## Reglen

Fordelingen følger ugedagen, og hver anden uge bytter drengene, så søndag ikke altid er den samme.

1. Find ISO-ugenummeret. Ugen starter **mandag**. Uge 1 er ugen med årets første torsdag. Det er det ugenummer, der står i en almindelig kalender.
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

Logikken ligger i `whoEmpties(date)` i [`dishwasher.js`](dishwasher.js). `script.js` viser kun resultatet.

## Filer

| Fil | Rolle |
| --- | --- |
| `index.html` | Siden |
| `style.css` | Udseende |
| `script.js` | Sætter dato og navne ind i siden og tegner den igen, når datoen skifter |
| `dishwasher.js` | Den rene fordelingsfunktion |
| `dishwasher.test.js` | Automatiske tests |
| `package.json` | Fortæller Node, at `.js`-filer er moduler. Ingen pakker skal installeres. |

## Sådan kører du testene

Kræver Node.js. Ingen `npm install`.

```bash
node --test
```

Det samme er `npm test`. Testene tjekker konkrete datoer, at lige uger bytter, at to uger giver 7 dage til hver, og at de næste 7 dage følger samme regel.

## Sådan ser du siden

Åbn `index.html` i en browser. Modulerne virker også via en lille lokal server, hvis browseren brokker sig over `file://`:

```bash
python3 -m http.server
```

Åbn derefter `http://localhost:8000`.

Står siden åben hen over midnat, tegnes den igen ét sekund efter lokal midnat. En fane der har ligget i baggrunden, tjekker datoen når den bliver synlig igen, så gårsdagens vagt ikke bliver stående.

### GitHub Pages

Når ændringen er merget til `main`:

1. Gå til repositoryets **Settings**.
2. Vælg **Pages** i menuen til venstre.
3. Under **Build and deployment** skal **Source** være **Deploy from a branch**.
4. Vælg branch **main** og mappe **/ (root)**.
5. Gem. Efter et øjeblik ligger siden på `https://<bruger>.github.io/<repo>/`.

## Opgaven

Siden er lavet til et skoleforum (SmartLearning C#-kursus, modul 2) ud fra denne opgave:

> Byg en lille, enkel webside "Hvem tømmer opvaskeren?" til en familie med to drenge, Magnus (8) og Malthe (11). Det er en meget lille vibe-coded løsning til et skoleforum (SmartLearning C#-kursus, modul 2), så hold det helt simpelt og let at forklare.
>
> Krav:
> - Ren statisk side: index.html (+ evt. style.css og script.js), ingen build, ingen framework, ingen backend. Skal kunne køre via GitHub Pages.
> - Viser dagens dato og ugedag på dansk og stort og tydeligt hvem der tømmer opvaskeren i dag. Fordeling på skift efter ugedag, fx mandag/onsdag/fredag/søndag = Magnus, tirsdag/torsdag/lørdag = Malthe, men gør det deterministisk og retfærdigt over uger (fx skift efter dag nummer i året eller ugenummer så søndag ikke altid er samme dreng). Vælg en simpel, forklarlig regel og skriv den i README.
> - Vis også en lille oversigt over de næste 7 dage.
> - Pæn, venlig, mobilvenlig styling, dansk tekst.
> - Gem ingen persondata ud over de to fornavne.
>
> Test først: læg fordelingslogikken i en lille ren funktion og tilføj simple automatiske tests (fx Node med indbygget node:test, ingen dependencies) der tjekker at fordelingen for konkrete datoer er korrekt og skifter som forventet. Kør testene og verificér siden i en browser (tag et screenshot til artefakt).
>
> Når testene er grønne: opdater README (dansk: hvad den gør, reglen, hvordan man kører testene, den prompt der beskriver opgaven), og åbn en pull request mod main. Rapportér PR-link, testresultat og screenshot. Hvis du kan, nævn hvordan GitHub Pages slås til (Settings > Pages > main / root).
