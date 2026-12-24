# Julesange

Sangene til juleaften på telefonen: store bogstaver, aftenens program i rækkefølge og et lys på
juletræet for hver sang, vi har sunget. Åben for alle uden login på https://julesange.kaspert.dk –
del programmet med en QR-kode ("Del").

React 19 + Vite + Tailwind 4 som PWA i `web/`, samme stil som [`jul`](https://github.com/ktroelsen/jul).
Ingen backend: sangene ligger i `web/src/songs.ts`, og telefonen husker selv resten. Virker uden net.

```bash
npm --prefix web install
npm --prefix web run dev     # http://localhost:5186
npm --prefix web run lint && npm --prefix web test && npm --prefix web run build
```

Deploy: se [docs/simply-deploy.md](docs/simply-deploy.md).
