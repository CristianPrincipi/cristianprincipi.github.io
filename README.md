# Portfolio di Cristian Principi

Il sito pubblicato su https://cristianprincipi.github.io (dal 24 nov 2026). È il sito classico, ora in
`~/Progetti/Portfolio-old`, rifatto con React e quattro strumenti, approvati anche per i siti dei clienti:

| Strumento | Dove si vede | File |
|---|---|---|
| **Motion** (motion.dev) | sipario, demo di David nell'apertura, nome gigante, rivelazione delle immagini, barra | `src/components/site/*` |
| **Bklit UI** (heatmap, gauge) | Attività: 665 contributi GitHub veri; The Office: budget della finestra di 5 ore con le soglie vere del governatore | `src/components/charts/` |
| **Kokonut UI** | Agent Lanes (Michael, Pam, Kelly), Tool Approval (tieni premuto per pubblicare), Marker Text (titolo), Scroll Index (indice a destra, da 1280 px) | `src/components/kokonutui/` |
| **Anti-AI slop** (github.com/Laith0003/ux-skill, wiki "Anti-AI slop ban list") | regole seguite: niente card uguali in fila, movimento solo su poche cose, numeri veri, grafici con i colori del sito | — |

## Comandi

```fish
bun install
bun run dev        # sviluppo, http://localhost:5173
bun run build      # sito statico in dist/ (percorsi relativi: funziona anche in una sottocartella)
bun run preview    # anteprima di dist/
```

## Dove stanno le cose

- `src/content.ts`: **tutti i testi**, italiano e inglese con la stessa struttura (TypeScript segnala una
  chiave mancante). Copiati dal sito classico: se cambia lì, va cambiato anche qui.
- `src/index.css`: in fondo la palette. Il trucco principale: i componenti di Kokonut e Bklit usano i
  colori `zinc` e `blue` di Tailwind, che qui sono **ridefiniti** sui verdi del sito, così non vanno
  riscritti. Le sezioni scure hanno la classe `dark`, e i componenti al loro interno passano da soli
  alla variante scura.
- `src/data/github.json`: contributi GitHub fotografati il 24 nov 2026. Per aggiornarli:
  `gh api graphql -f query='{user(login:"CristianPrincipi"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}' --jq '...'`
  (il comando completo è nella storia di questa sessione; cambiare anche `fetched`).
- `public/assets/`: immagini, font, video e CV copiati dal sito classico.

## Modifiche fatte ai componenti installati

I componenti shadcn sono copiati nel progetto, quindi si possono toccare. Fatto finora:
- Kokonut `ai-agent-lanes` e `ai-tool-approval`: prop `labels` per tradurre i testi dell'interfaccia.
- Bklit `heatmap-x-axis` (prop `locale`) e `heatmap-tooltip` (`formatDate`, `formatWeekday`): mesi e date
  in italiano.

Reinstallarli con `shadcn add --overwrite` cancellerebbe queste modifiche.

## Da sapere

- Il JavaScript pesa ~676 kB (223 kB compressi), quasi tutto Bklit + Motion. Il sito classico non ha
  JavaScript di libreria.
- Il form usa la chiave Web3Forms del sito classico; l'oggetto delle mail è "Portfolio: …".
- `public/cv.html` è il CV del sito classico, copiato perché il suo indirizzo resti valido. I PDF si
  rigenerano ancora da `~/Progetti/Portfolio-old` (vedi il suo CLAUDE.md), poi vanno copiati in `public/assets/cv/`.

## Pubblicazione

Repo `CristianPrincipi/cristianprincipi.github.io`, ramo `main`. A ogni push la GitHub Action
`.github/workflows/deploy.yml` compila con bun e pubblica `dist/` su GitHub Pages (sorgente Pages:
"GitHub Actions"). La storia del sito classico è nei commit precedenti dello stesso repo.
