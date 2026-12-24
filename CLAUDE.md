# Julesange – noter til Claude

- Søsterapp til `jul` (samme frontend og stil), men helt statisk: ingen .NET, intet login, intet API. Tjek: `npm --prefix web run lint`, `npm --prefix web test` og `npm --prefix web run build`.
- UI-tekster er på dansk; kode og kommentarer på engelsk.
- Sangene står i `web/src/songs.ts`. Siden er offentlig, så kun tekster uden ophavsret (forfatteren død for over 70 år siden) må lægges ind – altså ikke Søren Banjomus, Rudolf, Juletræet med sin pynt o.l. `code` (ét bogstav) indgår i delte links (`?p=…`) og må aldrig ændres eller genbruges. Træet har 12 pladser til lys (`SPOTS` i `Tree.tsx`); flere sange kræver flere pladser.
- Rene funktioner til programmet ligger i `web/src/program.ts` (testet). Det, telefonen husker (program, tændte lys pr. aften, tekststørrelse), ligger i `web/src/evening.tsx` i localStorage.
- Adresser ligger efter `#` (`route.ts`), så IIS kun skal kunne vise `index.html`.
- Farver er tokens i `web/src/index.css`; brug aldrig faste farver i komponenter. Træet og sangsiden er nat i begge temaer. Animationer kører kun uden `prefers-reduced-motion`.
- Offline: `web/public/sw.js` gemmer hele appen. Bump `CACHE`, når shell-filerne ændres. Ikonerne laves af `web/scripts/gen-icons.mjs`.
- Deploy sletter alt på sitet, der ikke er i build'et. Fjern aldrig guard'en i `deploy.yml`, og ret aldrig `SIMPLY_WEBDEPLOY_*` uden at brugeren bekræfter værdierne.
