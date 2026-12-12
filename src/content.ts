/* Tutti i testi del sito, in italiano e in inglese. Stessa struttura nelle due lingue:
   TypeScript segnala una chiave mancante. Ripresi dal sito principale (~/Progetti/Portfolio). */

const it = {
  title: "Cristian Principi · Automazione e AI",
  nav: { role: "automazione & AI", systems: "Sistemi", activity: "Attività", story: "Storia", services: "Servizi", contact: "Contatti" },

  hero: {
    label: "Dal messaggio al dato",
    // il titolo è spezzato per poter evidenziare due frasi con MarkerText
    title: ["Costruisco sistemi di automazione con l'intelligenza artificiale. Bot, agenti e integrazioni che trasformano ", "un messaggio", " in ", "dati ordinati", "."],
    cta: "Guarda i sistemi",
    note: "Ricostruzione illustrativa dei comandi di David",
  },

  mission: {
    label: "La missione",
    big: "Le persone decidono. Il resto lo fa il sistema.",
    film: "Tre sistemi in 29 secondi. In inglese, con audio.",
    p1: "Ricopiare dati, rincorrere scadenze, riassumere documenti, passare il lavoro da una persona all'altra: sono compiti che un sistema ben costruito svolge da solo, ogni giorno, senza dimenticare nulla. Io lo costruisco intorno agli strumenti che usi già, e lascio a te le decisioni che contano.",
    principles: [
      ["L'AI dove serve", "Codice deterministico ovunque altro, per tenere sotto controllo costi ed errori."],
      ["Affidabile prima che brillante", "Retry, timeout, log. Un guasto diventa un avviso, mai un silenzio."],
      ["Negli strumenti che hai già", "Notion, calendario, fogli, chat. Nessun nuovo gestionale da imparare."],
      ["I dati restano tuoi", "Sui tuoi account, senza telemetria, con i segreti cifrati."],
    ],
  },

  sys: { label: "Sistemi selezionati", sub: "AI, bot, automazione, database", code: "Codice su GitHub" },

  david: {
    kind: "Assistente AI su Telegram",
    desc: "Un assistente personale che tiene in Notion spese, libri, appunti e promemoria, e trasforma video, articoli e PDF in riassunti e poi in manuali vivi da interrogare dalla chat. Scrive anche per primo: briefing del mattino, allarmi di budget, riepilogo settimanale.",
    facts: [
      "Python asincrono su API Claude, Notion, Google Calendar e Telegram",
      "Retry con backoff, timeout, log strutturati, errori notificati in chat",
      "Test offline, CI e deploy automatico in Docker sul mio server",
    ],
    cmds: [
      "spesa nel mese corrente",
      "budget: speso, totale, residuo",
      "evento su Google Calendar",
      "riassunto strutturato in Notion",
      "unisce la fonte al manuale dell'area",
      "rilegge il manuale in chat",
      "annulla l'ultima modifica",
    ],
  },

  office: {
    kind: "Sistema multi-agente",
    desc: "Un'agenzia di agenti AI. Ogni dipendente ha nome, ruolo, obiettivo, limiti e un proprio \"laptop\"; lavorano in reparti con una catena di comando, dentro il budget di un abbonamento. Prima del limite salvano un checkpoint e riprendono da lì. Io la apro, la chiudo e parlo con chiunque da Telegram.",
    facts: [
      "Claude Code headless con un server MCP scritto apposta",
      "Un governatore del budget controlla ogni chiamata agli strumenti",
      "Spese, assunzioni e pubblicazioni passano dalla mia approvazione",
      "Ogni risultato dichiara cosa è stato verificato e cosa no",
    ],
    priv: "Repository privato: demo su richiesta.",
    task: "Prepara 4 bozze di post LinkedIn sui miei progetti",
    answer: "Lavoro finito: 4 bozze pronte, controllate da Pam. Non controllato: il lotto 1 non è stato riletto con la nuova regola.",
    lanes: {
      michael: { split: "Divide il lavoro", splitR: "Pam coordina, Kelly scrive. Niente dati inventati.", report: "Scrive il rapporto" },
      pam: { brief: "Legge i README dei progetti", briefR: "5 progetti, solo fatti verificabili", review: "Rilegge le 4 bozze", reviewR: "4 approvate, 1 frase tolta" },
      kelly: { draft: "Scrive le bozze", draftR: "linkedin_batch2.md" },
      sumPam: "Bozze controllate contro i README.",
      sumKelly: "4 bozze in linkedin_batch2.md.",
    },
    budget: "Budget · finestra di 5 ore",
    zones: ["Open", "Yellow", "Closing", "Closed"],
    approvalHead: "Prima di pubblicare, chiede a me",
    approvalHint: "Prova: tieni premuto per approvare la pubblicazione, oppure rifiuta.",
    approval: {
      title: "Pubblicare su LinkedIn",
      reason: "Kelly ha finito le bozze e Pam le ha rilette. Pubblicare è un'azione che non si annulla.",
      done: "Pubblicazione approvata: la bozza 1 va in coda.",
      denied: "Rifiutato: le bozze restano in linkedin_batch2.md.",
      again: "Ricomincia",
    },
    note: "Ricostruzione di una sessione reale: i messaggi di sistema e il compito sono quelli veri, i tempi sono illustrativi.",
    lanesUi: {
      tools: { think: "Pensa", search: "Cerca", read: "Legge", write: "Scrive" },
      doneIn: (t: string) => `Finito in ${t}`,
      working: (n: number, t: string) => `${n} ${n === 1 ? "agente al lavoro" : "agenti al lavoro"} · ${t}`,
      ready: "Pronto",
      lead: (t: string) => `Michael · ${t}`,
      replay: "Rivedi la sessione",
      pause: "Pausa",
      play: "Avvia",
      notStarted: "Non ancora partito",
    },
    approvalUi: {
      destructive: "Irreversibile",
      asksEveryTime: "Chiede ogni volta",
      dontAskAgain: "Non chiedere più per",
      deny: "Rifiuta",
      allow: "Approva",
      holdToAllow: "Tieni premuto",
      holdAria: "Approva. Tieni premuto per confermare",
      replay: "Ricomincia",
      denied: "Rifiutato",
      failed: "Non riuscito",
      using: ["In corso", "Fatto"] as [string, string],
    },
  },

  apps: {
    kind: "App Android",
    desc: "Un tracker di abitudini e una to-do su post-it. Funzionano senza rete e si sincronizzano nei due sensi con il tuo database Notion: l'app è l'interfaccia comoda, Notion resta la fonte dei dati.",
    facts: [
      "Kotlin, Jetpack Compose, Room, WorkManager, widget in Glance",
      "Offline-first: ogni modifica è salvata subito e inviata dopo",
      "Token cifrato AES-256 nel Keystore, nessuna telemetria",
    ],
    steady: { week: "Settimana", month: "Mese", year: "Anno", stats: "Statistiche", settings: "Impostazioni", habits: "Abitudini", widgets: "Widget" },
    stillnote: { today: "Oggi", calendar: "Calendario", projects: "Progetti", newTask: "Nuova", night: "Notte", widgets: "Widget" },
  },

  notion: {
    kind: "Automazione Notion",
    title: "Un solo posto per i dati",
    desc: "Il mio spazio Notion tiene attività, abitudini, aree e finanze. Non lo compilo a mano: ci scrivono il bot, le app e gli agenti, ognuno nelle sue colonne, senza sovrascriversi.",
    facts: [
      "Colonne mappate per ID: rinominarle non rompe la sincronizzazione",
      "Conflitti risolti con regole dichiarate, mai un valore vuoto sopra un dato vero",
      "Limiti dell'API rispettati: richieste regolate e ritentate",
    ],
    alt: "La pagina iniziale del mio Notion: attività, abitudini del giorno e le aree",
  },

  template: {
    kind: "Template Notion",
    title: "Spazi pronti da duplicare",
    desc: "Database progettati perché un'automazione possa leggerli e scriverli: relazioni, colonne e pagine già al loro posto. Il template di David ne contiene otto e si duplica in un clic.",
    link: "Apri il template",
    head: "david · template notion · 8 database",
    rows: [
      "Ogni spesa, collegata al suo mese",
      "Una pagina per mese, creata da David",
      "Libri letti e citazioni",
      "Le aree a cui tutto si collega",
      "Riassunti di video, articoli e PDF",
      "Manuale vivo: come lavorare meglio",
      "Manuale vivo: gestione del denaro",
      "Pagina strutturata con le prove dietro ogni riga",
    ],
  },

  activity: {
    label: "Attività",
    sub: "Contributi pubblici su GitHub",
    lead: (n: number, days: number) => `${n} contributi in un anno, distribuiti su ${days} giorni. Ogni quadrato è un giorno.`,
    note: (d: string) => `Dati del profilo GitHub CristianPrincipi, fotografati il ${d}. Il repository di The Office è privato e qui non compare.`,
    less: "Meno",
    more: "Più",
  },

  story: {
    label: "La mia storia",
    place: "Guidonia Montecelio, Roma",
    lead: "Di giorno risolvo problemi informatici per chi lavora. È lì che ho visto quanto tempo si perde a ricopiare dati a mano. Il resto del tempo lo passo a costruire i sistemi che lo evitano.",
    rows: [
      ["2019", "Diploma in Informatica, 100/100", "ITT Alessandro Volta, Guidonia. C++, web, database, reti."],
      ["2021", "Tirocinio in Eni", "Vincitore dell'Innovation Day, categoria Best Market Appealing Solution. Progetto Data 4 Good: analisi di dati pubblici su aria e traffico a Milano."],
      ["2023–24", "Google Cybersecurity", "Certificato professionale in otto corsi: reti, Linux e SQL, gestione dei rischi, rilevamento e risposta, automazione con Python."],
      ["2024–oggi", "IT Consultant, IWS Consulting", "In presidio presso un cliente del settore lusso: richieste dall'apertura alla soluzione, utenze Active Directory, script PowerShell."],
      ["In parallelo", "Autodidatta, AI-first", "Ho costruito prima gli strumenti che servivano a me, poi un intero team di agenti. Lavoro con piani scritti, test e revisione prima di ogni rilascio, su Arch Linux."],
    ],
  },

  services: {
    label: "Cosa posso fare per te",
    sub: "Si parte da un problema, non da una tecnologia",
    items: [
      ["Automazioni con AI", "Un messaggio, una foto o un vocale diventano dati ordinati nel tuo strumento, con un riepilogo a fine giornata."],
      ["Bot e assistenti", "Assistenti su Telegram per te o per il tuo staff, che rispondono solo a chi deve usarli."],
      ["Sistemi multi-agente", "Più agenti che si dividono il lavoro con ruoli, limiti e la tua approvazione sui passi che contano."],
      ["Integrazioni", "Notion, Google Calendar, fogli e API che iniziano a parlarsi, senza cambiare gli strumenti che usi."],
      ["App Android e siti web", "Quando al sistema serve un'interfaccia: un'app che funziona offline o un sito come questo."],
      ["Template Notion", "Spazi di lavoro progettati per essere usati dalle persone e scritti dalle automazioni."],
    ],
  },

  contact: {
    label: "Contatti",
    title: "C'è un lavoro che si ripete ogni settimana?",
    titleEm: "Parliamone.",
    cv: "Curriculum (PDF)",
    cvHref: "assets/cv/Cristian-Principi-CV-IT.pdf",
    name: "Nome",
    email: "Email",
    msg: "Messaggio",
    send: "Invia",
    sending: "Invio in corso…",
    ok: "Messaggio inviato. Ti rispondo presto.",
    err: "Invio non riuscito. Riprova tra poco o scrivimi su LinkedIn.",
    fill: "Compila nome, email e messaggio.",
  },

  foot: { made: "Progettato e scritto da me, con React, Motion, Bklit UI e Kokonut UI.", top: "Torna su ↑" },
};

export type Copy = typeof it;

const en: Copy = {
  title: "Cristian Principi · Automation and AI",
  nav: { role: "automation & AI", systems: "Systems", activity: "Activity", story: "Story", services: "Services", contact: "Contact" },

  hero: {
    label: "From message to data",
    title: ["I build automation systems with artificial intelligence. Bots, agents and integrations that turn ", "a message", " into ", "tidy data", "."],
    cta: "See the systems",
    note: "Illustrative reconstruction of David's commands",
  },

  mission: {
    label: "The mission",
    big: "People decide. The system does the rest.",
    film: "Three systems in 29 seconds. In English, with sound.",
    p1: "Copying data, chasing deadlines, summarising documents, handing work from one person to the next: these are tasks a well-built system does by itself, every day, without forgetting anything. I build it around the tools you already use, and leave you the decisions that matter.",
    principles: [
      ["AI where it helps", "Deterministic code everywhere else, to keep costs and errors under control."],
      ["Reliable before clever", "Retries, timeouts, logs. A failure becomes an alert, never a silence."],
      ["Inside the tools you have", "Notion, calendar, spreadsheets, chat. No new management software to learn."],
      ["Your data stays yours", "On your own accounts, with no telemetry and encrypted secrets."],
    ],
  },

  sys: { label: "Selected systems", sub: "AI, bots, automation, databases", code: "Code on GitHub" },

  david: {
    kind: "AI assistant on Telegram",
    desc: "A personal assistant that keeps expenses, books, notes and reminders in Notion, and turns videos, articles and PDFs into summaries, then into living manuals you can query from the chat. It also speaks first: morning briefings, budget warnings, a weekly recap.",
    facts: [
      "Async Python on the Claude, Notion, Google Calendar and Telegram APIs",
      "Retries with backoff, timeouts, structured logs, errors reported in chat",
      "Offline tests, CI and automatic Docker deploy to my own server",
    ],
    cmds: [
      "expense in the current month",
      "budget: spent, total, left",
      "event on Google Calendar",
      "structured summary in Notion",
      "merges the source into the area's manual",
      "reads the manual back in chat",
      "reverses the last change",
    ],
  },

  office: {
    kind: "Multi-agent system",
    desc: "An agency of AI agents. Each employee has a name, a role, a goal, limits and their own \"laptop\"; they work in departments with a chain of command, inside the budget of a subscription. Before the limit they save a checkpoint and resume from it. I open it, close it and talk to anyone from Telegram.",
    facts: [
      "Headless Claude Code with a purpose-built MCP server",
      "A budget governor checks every tool call",
      "Spending, hiring and publishing go through my approval",
      "Every result states what was verified and what was not",
    ],
    priv: "Private repository: demo on request.",
    task: "Prepare 4 LinkedIn post drafts about my projects",
    answer: "Work done: 4 drafts ready, checked by Pam. Not checked: batch 1 was not re-read against the new rule.",
    lanes: {
      michael: { split: "Splits the work", splitR: "Pam coordinates, Kelly writes. No invented data.", report: "Writes the report" },
      pam: { brief: "Reads the project READMEs", briefR: "5 projects, verifiable facts only", review: "Re-reads the 4 drafts", reviewR: "4 approved, 1 sentence cut" },
      kelly: { draft: "Writes the drafts", draftR: "linkedin_batch2.md" },
      sumPam: "Drafts checked against the READMEs.",
      sumKelly: "4 drafts in linkedin_batch2.md.",
    },
    budget: "Budget · 5-hour window",
    zones: ["Open", "Yellow", "Closing", "Closed"],
    approvalHead: "Before publishing, it asks me",
    approvalHint: "Try it: press and hold to approve publishing, or deny it.",
    approval: {
      title: "Publish on LinkedIn",
      reason: "Kelly finished the drafts and Pam re-read them. Publishing cannot be undone.",
      done: "Publishing approved: draft 1 goes into the queue.",
      denied: "Denied: the drafts stay in linkedin_batch2.md.",
      again: "Start over",
    },
    note: "Reconstruction of a real session: the system messages and the task are the real ones, the timings are illustrative.",
    lanesUi: {
      tools: { think: "Thinking", search: "Search", read: "Read", write: "Write" },
      doneIn: (t: string) => `Done in ${t}`,
      working: (n: number, t: string) => `${n} ${n === 1 ? "agent" : "agents"} working · ${t}`,
      ready: "Ready",
      lead: (t: string) => `Michael · ${t}`,
      replay: "Replay the session",
      pause: "Pause",
      play: "Play",
      notStarted: "Not started yet",
    },
    approvalUi: {
      destructive: "Irreversible",
      asksEveryTime: "Asks every time",
      dontAskAgain: "Don't ask again for",
      deny: "Deny",
      allow: "Allow",
      holdToAllow: "Hold to allow",
      holdAria: "Allow. Press and hold to confirm",
      replay: "Start over",
      denied: "Denied",
      failed: "Failed",
      using: ["Running", "Done"] as [string, string],
    },
  },

  apps: {
    kind: "Android apps",
    desc: "A habit tracker and a to-do app on post-its. They work with no signal and sync both ways with your Notion database: the app is the comfortable interface, Notion stays the source of the data.",
    facts: [
      "Kotlin, Jetpack Compose, Room, WorkManager, Glance widgets",
      "Offline-first: every change is saved at once and sent afterwards",
      "Token encrypted with AES-256 in the Keystore, no telemetry",
    ],
    steady: { week: "Week", month: "Month", year: "Year", stats: "Stats", settings: "Settings", habits: "Habits", widgets: "Widgets" },
    stillnote: { today: "Today", calendar: "Calendar", projects: "Projects", newTask: "New", night: "Night", widgets: "Widgets" },
  },

  notion: {
    kind: "Notion automation",
    title: "One place for the data",
    desc: "My Notion workspace holds tasks, habits, areas and finances. I don't fill it in by hand: the bot, the apps and the agents write to it, each in its own columns, without overwriting each other.",
    facts: [
      "Columns mapped by ID: renaming them does not break sync",
      "Conflicts resolved by stated rules, never an empty value over real data",
      "API limits respected: requests throttled and retried",
    ],
    alt: "The home page of my Notion: tasks, today's habits and the areas",
  },

  template: {
    kind: "Notion templates",
    title: "Workspaces ready to duplicate",
    desc: "Databases designed so that an automation can read and write them: relations, columns and pages already in place. David's template holds eight of them and duplicates in one click.",
    link: "Open the template",
    head: "david · notion template · 8 databases",
    rows: [
      "Every expense, linked to its month",
      "One page per month, created by David",
      "Books read and quotes",
      "The areas everything links to",
      "Summaries of videos, articles and PDFs",
      "Living manual: how to work better",
      "Living manual: managing money",
      "Structured page with the evidence behind each row",
    ],
  },

  activity: {
    label: "Activity",
    sub: "Public contributions on GitHub",
    lead: (n: number, days: number) => `${n} contributions in a year, spread over ${days} days. Each square is a day.`,
    note: (d: string) => `Data from the CristianPrincipi GitHub profile, captured on ${d}. The Office repository is private and does not appear here.`,
    less: "Less",
    more: "More",
  },

  story: {
    label: "My story",
    place: "Guidonia Montecelio, Rome",
    lead: "By day I solve IT problems for people at work. That is where I saw how much time is lost copying data by hand. The rest of my time goes into building the systems that avoid it.",
    rows: [
      ["2019", "Diploma in Computer Science, 100/100", "ITT Alessandro Volta, Guidonia. C++, web, databases, networks."],
      ["2021", "Internship at Eni", "Winner of the Innovation Day, Best Market Appealing Solution category. Data 4 Good project: analysis of public air-quality and traffic data in Milan."],
      ["2023–24", "Google Cybersecurity", "Professional certificate in eight courses: networks, Linux and SQL, risk management, detection and response, automation with Python."],
      ["2024–today", "IT Consultant, IWS Consulting", "On site at a client in the luxury sector: requests from intake to resolution, Active Directory accounts, PowerShell scripts."],
      ["Alongside", "Self-taught, AI-first", "I first built the tools I needed myself, then a whole team of agents. I work with written plans, tests and review before every release, on Arch Linux."],
    ],
  },

  services: {
    label: "What I can do for you",
    sub: "It starts from a problem, not a technology",
    items: [
      ["Automation with AI", "A message, a photo or a voice note becomes tidy data in your tool, with a summary at the end of the day."],
      ["Bots and assistants", "Telegram assistants for you or your staff, answering only the people meant to use them."],
      ["Multi-agent systems", "Several agents sharing the work, with roles, limits and your approval on the steps that matter."],
      ["Integrations", "Notion, Google Calendar, spreadsheets and APIs that start talking to each other, without changing the tools you use."],
      ["Android apps and websites", "When the system needs an interface: an app that works offline, or a site like this one."],
      ["Notion templates", "Workspaces designed to be used by people and written by automations."],
    ],
  },

  contact: {
    label: "Contact",
    title: "Is there a job that repeats every week?",
    titleEm: "Let's talk.",
    cv: "Résumé (PDF)",
    cvHref: "assets/cv/Cristian-Principi-CV-EN.pdf",
    name: "Name",
    email: "Email",
    msg: "Message",
    send: "Send",
    sending: "Sending…",
    ok: "Message sent. I'll get back to you soon.",
    err: "Sending failed. Try again shortly or write to me on LinkedIn.",
    fill: "Please fill in name, email and message.",
  },

  foot: { made: "Designed and written by me, with React, Motion, Bklit UI and Kokonut UI.", top: "Back to top ↑" },
};

export const COPY = { it, en };
export type Lang = keyof typeof COPY;
