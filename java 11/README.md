# Java XI — Katalogu i parë me React

## Çfarë realizova

Një katalog me 8 aktivitete, i ndërtuar me React (Vite). Gjithë kodi është te `src/App.jsx`, me tre komponentë:

| Komponenti | Çfarë bën |
|---|---|
| `App` | Mban gjendjen me `useState` (teksti i kërkimit dhe kategoria), filtron listën gjatë render-it, shfaq numrin e rezultateve ose gjendjen bosh. |
| `FilterBar` | Fusha e kërkimit dhe zgjedhja e kategorisë. Vlerat i merr nga `App` përmes props (input i kontrolluar). |
| `ActivityCard` | Shfaq një aktivitet: titullin, kategorinë, çmimin ("Falas" kur është 0) dhe vendet ("Nuk ka vende të lira" kur janë 0). |

Të dhënat vijnë nga `src/data.js` dhe kalojnë te komponentët vetëm përmes props. Çdo kartë ka `key={activity.id}`. Nuk përdoret `querySelector`, `innerHTML` ose ndryshim manual i DOM.

**Rasti i shtuar:** filtri sipas kategorisë (Të gjitha / Praktikë / Shkencë / Art). Ai punon bashkë me kërkimin.

## Si ta hapësh

```sh
npm install
npm run dev
```

Pastaj hap URL-në që tregon Vite (p.sh. `http://127.0.0.1:5173`).

## Testet

| # | Hyrja | Rezultati i pritur | Rezultati i marrë |
|---|---|---|---|
| 1 | Hapja e faqes | 8 karta, "U gjetën 8 aktivitete" | 8 karta ✅ |
| 2 | Kërkimi `POSTER` | 1 kartë: "Poster me tipografi" | 1 kartë ✅ (kërkimi nuk varet nga shkronjat e mëdha/vogla) |
| 3 | Kërkimi `zzzz` | 0 aktivitete dhe mesazhi i gjendjes bosh | "Asnjë aktivitet nuk përputhet me kërkimin." ✅ |
| 4 | Ndryshova `price: 12` → `15` te `data.js` (Poster) | Karta tregon "Çmimi: 15 €" pa ndryshuar komponentin | "Çmimi: 15 €" ✅ (pastaj e ktheva në 12) |
| 5 (ekstra) | Kategoria `Shkencë` | 3 karta | 3 karta ✅ |
| 6 (ekstra) | Kategoria `Shkencë` + kërkimi `harta` | 1 kartë: "Harta e yjeve" | 1 kartë ✅ |

## Reflektimi

Në JS të thjeshtë duhej ta gjeja elementin me `querySelector` dhe ta ndryshoja vetë listën në faqe. Në React vetëm ndryshoj gjendjen (`setSearch`), dhe React e vizaton listën përsëri vetë. Filtrimi është thjesht një `filter()` brenda render-it, prandaj lista në ekran përputhet gjithmonë me atë që ka shkruar përdoruesi.

## Deklarimi i AI dhe burimeve

Për realizimin dhe testimin kam përdorur Claude (AI) si ndihmës. Burimet: fleta javore, kapitulli 11 i librit dhe dokumentacioni i React (react.dev).
