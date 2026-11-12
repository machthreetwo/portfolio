// Everything personal lives here — edit this file to change the site's copy.
export const content = {
  name: 'Akash Kumar',
  handle: 'machthreetwo',
  role: 'Applied ML · Systems · Agents',
  tagline: 'I build ML systems from the first line up — the data pipeline, the model, the backend and the part nobody sees.',
  status: 'Open to AI startup internships',

  // Scroll story, panel 2.
  origin: {
    eyebrow: 'Callsign',
    title: 'Why machthreetwo',
    text: 'The MiG-25 Foxbat was built around one number: Mach 3.2. Everything on the airframe exists to serve it. That is how I like to build — pick the hard target, then engineer every layer underneath until it holds.',
  },

  // Scroll story, panel 3. The numbers are the ones the model is generated from.
  airframe: {
    eyebrow: 'This aircraft',
    title: 'Not a downloaded model',
    text: 'I wrote the airframe as a Python script: stations, lofted rings and airfoil sections laid out from the MiG-25P’s published figures. No traced image, no asset store.',
    specs: [
      ['Length', '19.75 m'],
      ['Span', '14.01 m'],
      ['Wing sweep', '40°'],
      ['Fin cant', '8°'],
    ],
  },

  closing: ['Below the surface', 'is where I work.'],

  // The three large case studies. `surface` is what a user sees;
  // `below` is the engineering underneath it.
  flagships: [
    {
      id: 'pitwall',
      title: 'PitWall',
      kind: 'Motorsport · Simulation · ML',
      status: 'In build',
      summary:
        'A race telemetry and strategy engine in Python. It simulates a Grand Prix lap by lap, streams car telemetry, scores pit strategies against each other and predicts tyre degradation.',
      surface: 'A CLI and an API that answer one question: when do we pit?',
      below: [
        ['Tyre model', 'Compounds as abstract base classes with pace offset, degradation per lap and a cliff past tyre life. Strategies are scored on total race time, pit loss included.'],
        ['Vectorised simulator', 'The whole field as one (cars × laps) NumPy array — lap times, positions by lap and gaps to the leader with no Python loops.'],
        ['Streaming telemetry', 'Generator pipelines over a 10 Hz feed: rolling means, braking-zone detection and typed, frozen samples behind a Protocol.'],
        ['Concurrency', 'Monte Carlo race outcomes fanned out across threads and processes; live car feeds merged with asyncio.'],
        ['Prediction', 'A scikit-learn degradation model, linear baseline against a random forest, scored on held-out laps.'],
        ['Storage and serving', 'Integer-millisecond timing end to end, a SQLite race database, a FastAPI service and a pytest suite per module.'],
      ],
      tags: ['Python 3.12', 'NumPy', 'pandas', 'scikit-learn', 'asyncio', 'FastAPI', 'SQLite'],
      link: 'https://github.com/machthreetwo/pitWALL',
      chart: true,
    },
    {
      id: 'engine',
      title: 'machthreetwo inference engine',
      kind: 'Systems · ML runtime',
      status: 'Started Nov 2026',
      summary:
        'An inference engine written from scratch. Work began on 12 November 2026 — the design notes and benchmarks land here as they are built, not before.',
      surface: null,
      below: [],
      tags: ['From scratch', 'In progress'],
      link: null,
    },
    {
      id: 'app',
      title: 'machthreetwo',
      kind: 'Agents · Mobile · Postgres',
      status: 'In daily use',
      summary:
        'My own command centre: tasks, notes and an applications tracker on Android. A scheduled agent drafts outreach through an HTTP API, and nothing is sent until I approve it on my phone.',
      surface: 'An approval queue on my phone.',
      below: [
        ['Two-layer approval guard', 'The API refuses any agent request that sets a pitch to approved. A database trigger refuses it again from the service role, so the agent cannot approve its own work even if it skips the API.'],
        ['State machine in the database', 'Draft → pending → approved → sent. The agent may only mark sent on an approved item and can never edit an approved pitch.'],
        ['Row-level security everywhere', 'Every table is restricted to the owner’s uid; the server-side key filters by owner on every query.'],
        ['Audit trail', 'Each status change is written to a timeline by trigger, marked as me or agent.'],
        ['Realtime and push', 'Supabase realtime into the app, FCM push for approvals, OTA updates for JS-only changes.'],
      ],
      tags: ['Expo', 'Supabase', 'Postgres triggers', 'RLS', 'Next.js', 'zod'],
      link: null,
    },
  ],

  // What I hold myself to. Each one points at evidence.
  principles: [
    {
      title: 'From scratch first',
      text: 'Before I reach for a framework I build the small version by hand. Gradient descent before scikit-learn, a single neuron before PyTorch, a hybrid retriever before a RAG library.',
    },
    {
      title: 'The nine-tenths below',
      text: 'A demo is the tip. Data cleaning, leak-free splits, failure modes, permissions and tests are the rest of the iceberg, and they are most of my commits.',
    },
    {
      title: 'Measured, not guessed',
      text: 'Ablations over opinions. If I claim a reranker helps, there is a run with it switched off. If I cannot explain a line, it does not ship.',
    },
  ],

  fundamentals: [
    { title: 'Linear regression by gradient descent', note: 'Slope and intercept updated by hand, no ML library', link: 'https://github.com/machthreetwo/LinearRegression_basic' },
    { title: 'Neural networks from a single neuron', note: 'Inputs · weights + bias, then a layer, then up', link: null },
    { title: 'Data structures and algorithms in C++', note: 'A running log, basics to advanced', link: 'https://github.com/machthreetwo/DSA' },
    { title: 'A procedural MiG-25', note: 'The aircraft on this page, generated from published dimensions', link: null },
  ],

  projects: [
    {
      title: 'Helios',
      kind: 'Heliophysics · Data',
      description:
        'Solar flare prediction from SDO/HMI SHARP parameters. 202,297 labelled hourly records over 1,292 active regions, 18 physics features, split by region so nothing leaks between train and test.',
      tags: ['JSOC', 'HEK', 'pandas', 'pytest'],
      link: 'https://github.com/machthreetwo/helios',
    },
    {
      title: 'Legal RAG',
      kind: 'Legal-tech · Retrieval',
      description:
        'Retrieval over Indian Supreme Court judgments. FAISS and BM25 hybrid search, cross-encoder reranking and Llama 3.1 on Groq, with ablation studies for each stage.',
      tags: ['FAISS', 'BM25', 'Reranking', 'Groq'],
      link: 'https://github.com/machthreetwo/Nyaay',
    },
    {
      title: 'OmniResol',
      kind: 'Gov-tech · Agents',
      description:
        'Seven ML agents triage complaints for public sector banks — emotion, severity, root cause and escalation — orchestrated with LangGraph over a Kafka-fed pipeline.',
      tags: ['LangGraph', 'Kafka', 'Redis', 'PostgreSQL'],
      link: 'https://github.com/machthreetwo/UCCD',
      badge: 'DFS / AI-CSPARC Hackathon 2026',
    },
    {
      title: 'InsideX',
      kind: 'Fintech · RAG',
      description:
        'Stock research copilot. Live market news is condensed into a five-point brief, and a RAG chat answers follow-ups with sources.',
      tags: ['FastAPI', 'Pathway', 'Chroma', 'React'],
      link: 'https://github.com/machthreetwo/INSIDEX-FULL',
      badge: 'Top 10 · IIT Ropar × Pathway',
    },
    {
      title: 'Claim Defender',
      kind: 'Insurtech · Document AI',
      description:
        'Photograph health-insurance documents and get the chance of rejection, with the clause behind each flag. IRDAI rules are checked directly; insurer terms are retrieved with RAG.',
      tags: ['FastAPI', 'OCR', 'Two-tier RAG'],
      link: 'https://github.com/machthreetwo/Claim_defender_backend',
    },
    {
      title: 'Astranet',
      kind: 'Space · Mobile',
      description:
        'Flutter app for spotting celestial objects: camera capture with an AI mode, detection history and a mission-control dashboard.',
      tags: ['Flutter', 'FastAPI', 'fl_chart'],
      link: 'https://github.com/machthreetwo/Astranet_app',
    },
  ],

  stack: ['Python', 'PyTorch', 'NumPy', 'scikit-learn', 'LangGraph', 'FAISS', 'FastAPI', 'Postgres', 'Kafka', 'Redis', 'Docker', 'React', 'C++'],

  awards: [
    { place: '2nd', title: 'Gen AI Hackathon', where: 'Team AetherFlux' },
    { place: 'Top 10', title: 'GenAI Hackathon', where: 'IIT Ropar × Pathway · Team AlienX' },
    { place: '2026', title: 'NASA Space Apps', where: 'Participant' },
  ],

  contact: {
    // Add the address you want public, e.g. 'you@example.com'.
    email: '',
    links: [
      { label: 'GitHub', href: 'https://github.com/machthreetwo' },
      // Add LinkedIn here: { label: 'LinkedIn', href: 'https://…' },
    ],
  },
}
