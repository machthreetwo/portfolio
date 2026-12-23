// Everything personal lives here — edit this file to change the site's copy.
export const content = {
  name: 'Akash Kumar',
  handle: 'machthreetwo',
  role: 'Machine learning · Backend · AI agents',
  tagline: 'I build machine learning projects from the ground up: the data, the model and the software around it.',

  // Scroll story, panel 2.
  origin: {
    eyebrow: 'About the name',
    title: 'Why “machthreetwo”?',
    text: 'It comes from the MiG-25, a jet that could fly at Mach 3.2, more than three times the speed of sound. It is the aircraft you see on this page.',
  },

  // Scroll story, panel 3. The numbers are the ones the model is generated from.
  airframe: {
    eyebrow: 'About this 3D model',
    title: 'I made the model myself',
    text: 'It is not a downloaded file. I wrote a Python script that builds the aircraft in Blender from the real MiG-25’s measurements.',
    specs: [
      ['Length', '19.75 m'],
      ['Wingspan', '14.01 m'],
      ['Wing sweep', '40°'],
    ],
  },

  // The large case studies, in page order (the first is No. 01). `surface` is what a user sees;
  // `below` is the engineering underneath it.
  flagships: [
    {
      id: 'mercury',
      title: 'Mercury',
      kind: 'Language models · From scratch',
      status: 'In progress',
      summary:
        'A language model I am building from nothing in Python: first a tokenizer, then autograd, then a small Llama-style transformer, all trained on short children’s stories. Each step is scored against the one before it.',
      surface: 'For now it writes nonsense stories one letter at a time. That is the starting point that every later model has to beat.',
      below: [
        ['Data', 'Reads the TinyStories validation set, 27,630 stories and 22.5 million characters, and splits it into separate stories.'],
        ['Bigram model', 'Counts which character follows which across every story, with a marker for where a story starts and ends.'],
        ['Sampling', 'Picks each next character at random, weighted by how often it followed the previous one, with a fixed seed so runs can be repeated.'],
        ['Scoreboard', 'Every step is logged with its model, its data and its score on held-out text, so improvements are measured rather than guessed.'],
      ],
      tags: ['Python', 'From scratch', 'TinyStories'],
      link: 'https://github.com/machthreetwo/mercury',
    },
    {
      id: 'pitwall',
      title: 'PitWall',
      kind: 'Motorsport · Simulation · ML',
      status: 'In progress',
      summary:
        'A Formula 1 race simulator and strategy tool written in Python. It simulates a race lap by lap, reads car data as it comes in, compares pit-stop plans and predicts how fast tyres wear out.',
      surface: 'You give it a race and it tells you the best lap to change tyres.',
      below: [
        ['Tyre model', 'Soft, medium and hard tyres each have their own speed, wear rate and lifespan. Every pit-stop plan is scored on total race time, including the time lost in the pit lane.'],
        ['Fast simulator', 'All cars and all laps are calculated at once as a single NumPy array, instead of looping one lap at a time.'],
        ['Live car data', 'Reads speed, throttle and brake data ten times a second, smooths it and finds the braking zones, using Python generators.'],
        ['Running many races at once', 'Many simulated races run in parallel across threads and processes to estimate who is likely to win.'],
        ['Tyre wear prediction', 'A scikit-learn model that predicts tyre wear, compared against a simple baseline and tested on laps it has not seen.'],
        ['Database, API and tests', 'Races are saved in SQLite and served through a FastAPI web API. Every module has its own tests.'],
      ],
      tags: ['Python 3.12', 'NumPy', 'pandas', 'scikit-learn', 'asyncio', 'FastAPI', 'SQLite'],
      link: 'https://github.com/machthreetwo/pitWALL',
      chart: true,
    },
    {
      id: 'afterburner',
      title: 'Afterburner',
      kind: 'Systems · C++ · Inference',
      status: 'Just started',
      summary:
        'An inference engine in modern C++, which runs models that were already trained in Python. The goal is to run a small Llama-style language model on a CPU from one binary, using hand-written fast matrix multiplication (AVX2 and threads) and 8-bit weights.',
      surface: null,
      below: [],
      tags: ['C++', 'CMake', 'AVX2', 'Docker'],
      link: null,
    },
    {
      id: 'app',
      title: 'machthreetwo',
      kind: 'Agents · Mobile · Postgres',
      status: 'I use it every day',
      summary:
        'My personal Android app for tasks, notes and tracking job applications. An AI agent writes draft messages for me, and nothing is sent until I approve it on my phone.',
      surface: 'A list of drafts on my phone, each with an approve button.',
      below: [
        ['The agent cannot approve its own work', 'The API rejects any attempt by the agent to mark a draft as approved. The database rejects it a second time, in case the API is bypassed.'],
        ['Fixed order of steps', 'Draft → waiting for approval → approved → sent. The agent can only send something I approved, and cannot edit it afterwards.'],
        ['Private by default', 'Every database table only returns rows that belong to my account.'],
        ['Full history', 'Every change is logged automatically and marked as made by me or by the agent.'],
        ['Live updates', 'The app updates instantly and sends a notification when a draft is waiting.'],
      ],
      tags: ['Expo', 'Supabase', 'Postgres triggers', 'RLS', 'Next.js', 'zod'],
      link: null,
    },
  ],

  // What I hold myself to. Each one points at evidence.
  principles: [
    {
      title: 'I build it by hand first',
      text: 'Before using a library, I write a small version myself so I know how it works. For example, I coded linear regression by hand before using scikit-learn.',
    },
    {
      title: 'I do the parts nobody sees',
      text: 'A demo is the easy part. Most of the work is cleaning data, handling errors, setting permissions and writing tests, and I do that too.',
    },
    {
      title: 'I test instead of guessing',
      text: 'If I say something improves a result, I have run it with and without that change. I do not use code I cannot explain.',
    },
  ],

  fundamentals: [
    { title: 'Linear regression by gradient descent', note: 'Written by hand, without a machine learning library', link: 'https://github.com/machthreetwo/LinearRegression_basic' },
    { title: 'Neural networks, starting from one neuron', note: 'Built up step by step without a framework', link: null },
    { title: 'Data structures and algorithms in C++', note: 'My practice log, from basics to advanced', link: 'https://github.com/machthreetwo/DSA' },
    { title: 'The 3D aircraft on this page', note: 'Generated by a Python script from real measurements', link: null },
  ],

  projects: [
    {
      title: 'Helios',
      kind: 'Heliophysics · Data',
      description:
        'A dataset for predicting solar flares from NASA satellite measurements. 202,297 labelled hourly records across 1,292 sunspot regions, with training and test data kept strictly separate.',
      tags: ['JSOC', 'HEK', 'pandas', 'pytest'],
      link: 'https://github.com/machthreetwo/helios',
    },
    {
      title: 'Legal RAG',
      kind: 'Legal-tech · Retrieval',
      description:
        'Ask questions about Indian Supreme Court judgments and get answers with sources. It combines keyword and meaning-based search, and I measured how much each step helps.',
      tags: ['FAISS', 'BM25', 'Reranking', 'Groq'],
      link: 'https://github.com/machthreetwo/Nyaay',
    },
    {
      title: 'OmniResol',
      kind: 'Gov-tech · Agents',
      description:
        'Sorts customer complaints for public sector banks. Seven AI agents read each complaint and work out its urgency, cause and who should handle it.',
      tags: ['LangGraph', 'Kafka', 'Redis', 'PostgreSQL'],
      link: 'https://github.com/machthreetwo/UCCD',
      badge: 'DFS / AI-CSPARC Hackathon 2026',
    },
    {
      title: 'InsideX',
      kind: 'Fintech · RAG',
      description:
        'A stock research assistant. It summarises live market news into five points and answers follow-up questions with sources.',
      tags: ['FastAPI', 'Pathway', 'Chroma', 'React'],
      link: 'https://github.com/machthreetwo/INSIDEX-FULL',
      badge: 'Top 10 · IIT Ropar × Pathway',
    },
    {
      title: 'Claim Defender',
      kind: 'Insurtech · Document AI',
      description:
        'Take photos of your health-insurance documents and it estimates how likely the claim is to be rejected, and which rule is the reason.',
      tags: ['FastAPI', 'OCR', 'Two-tier RAG'],
      link: 'https://github.com/machthreetwo/Claim_defender_backend',
    },
    {
      title: 'Astranet',
      kind: 'Space · Mobile',
      description:
        'A mobile app for identifying objects in the night sky with your camera, with a history of what you have found.',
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
    email: 'machthreetwo@gmail.com',
    links: [
      { label: 'GitHub', href: 'https://github.com/machthreetwo' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akash-kumar-154606340/' },
    ],
  },
}
