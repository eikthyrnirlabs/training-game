# Pisteklar

Pisteklar er et mobilvenligt træningsspil bygget som en statisk webapp. Spillet omsætter seks ugers ski-træning til 42 dage med quests, XP, ranks og bedrifter. Der er ingen konto, backend eller sporingscookies.

## Spillets funktioner

- Automatisk valg af aktuel uge og ugedag ud fra programperioden 21. december 2026–31. januar 2027.
- Manuel navigation mellem alle seks niveauer og syv ugedage.
- Individuelle flueben for 103 quests med teknik, dosering og lokale SVG-illustrationer.
- Progressive skater-balancequests med hoveddrej, knæløft, reach og balancemåtte.
- XP, seks ranks og syv bedrifter.
- Automatisk lagring i browserens `localStorage` under nøglen `pisteklar:progress:v1`.
- Mobilnavigation, tastaturvenlige faner og reduceret bevægelse efter operativsystemets indstilling.
- Web app-manifest, så siden kan føjes til telefonens hjemmeskærm.

Fremskridt er lokale for den enkelte browser og enhed. De synkroniseres ikke mellem telefon og computer, og de forsvinder, hvis browserdata ryddes. Brug knappen **Nulstil** i spillet til at slette fremdriften manuelt.

## Kør lokalt

Der kræves ingen pakkeinstallation eller build. Server den statiske mappe på loopback:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Åbn derefter `http://127.0.0.1:8000` i en browser.

## Test og syntaxkontrol

Node.js 20 eller nyere bruges til tests:

```bash
npm run check
npm test
```

Testene dækker programdata, dato- og ugeberegning, quests, XP, ranks, bedrifter, normalisering af lagrede data og lokale illustrationer.

## GitHub Pages

Workflowen `.github/workflows/pages.yml` kører syntaxkontrol og tests på pull requests. Efter push til `main` publiceres mappen `site/` med GitHub Pages.

Aktivér **Settings → Pages → Build and deployment → Source → GitHub Actions** for repositoryt. Den forventede adresse er derefter:

**https://eikthyrnirlabs.github.io/training-game/**

Åbn adressen på telefonen. Brug browserens menu **Føj til hjemmeskærm** for at starte spillet som en app. Første publicering sker først, når workflowen er merget til `main` og kører dér.

## Struktur

- `site/index.html` – semantisk app-shell og dialoger.
- `site/styles.css` – mobil først-design og tilgængelighed.
- `site/js/data.js` – øvelser, ugeplaner, ranks og bedrifter.
- `site/js/game.js` – rene funktioner til datoer, fremdrift, XP og ranks.
- `site/js/app.js` – DOM-rendering, navigation og lokal lagring.
- `site/assets/` – lokale illustrationer og app-ikon.
- `tests/game.test.js` – Node-testsuite uden eksterne afhængigheder.

Programmet er et spil og erstatter ikke individuel vejledning fra fysioterapeut eller læge.
