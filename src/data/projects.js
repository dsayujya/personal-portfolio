export const projects = [
  {
    slug: 'smartcook',
    index: '01',
    year: '2026',
    role: 'Full-Stack & AI Systems Engineer',
    timeline: '09/2026',
    domain: 'Multimodal AI · Mobile & Backend',
    title: 'SmartCook: Multimodal AI Recipe Recommendation System',
    cardSummary:
      'Flutter + FastAPI platform detecting groceries via cascading Gemini Vision (4.24s) and ranking 5,900+ PostgreSQL recipes in 1.15s (71.9x speedup).',
    heroMetric: '1.15s ranking (72x speedup)',
    stack: ['Flutter', 'FastAPI', 'PostgreSQL', 'Gemini Vision'],
    links: {
      github: 'https://github.com/dsayujya/smartcook',
      live: null,
    },
    metrics: [
      { value: '1.15s', label: '5,900+ recipes ranked (71.9x faster)' },
      { value: '4.24s', label: 'Gemini Vision scan (15.0x faster)' },
      { value: '70+', label: 'Isolated pantry staples' },
    ],
    diagramId: 'smartcook',
    diagramCaption:
      'Flutter client uploads compressed grocery photos to FastAPI; cascading Gemini Flash vision feeds synonym normalization and a top-150 PostgreSQL candidate pre-filter before dual-mode scoring.',
    snippet: {
      label: 'Dual-Mode Ranking Formula',
      language: 'text',
      code: `-- Evaluated over top-150 SQL pre-filtered candidates (<0.2s candidate fetch)
Ready-to-Cook:       0.30 * BasketCoverage + 0.70 * CorePrecision - 1.50 * MissingCorePenalty
Basket Maximization: 0.55 * BasketCoverage + 0.45 * CorePrecision - 1.00 * MissingCorePenalty`,
    },
    sections: {
      context: [
        'Cooking with ingredients already on hand fails in traditional recipe apps when manual entry is tedious, regional ingredient names vary, and slow database ORM joins scan thousands of recipes per request.',
        'SmartCook turns raw fridge or grocery photos into ranked, immediately cookable recipes across a 5,900+ recipe PostgreSQL dataset while pairing each match with sanitized culinary video tutorials.',
      ],
      architecture: {
        summary:
          'SmartCook separates image inference, canonical ingredient normalization, SQL candidate pre-filtering, and dual-mode scoring inside a containerized FastAPI microservice serving a Flutter mobile client.',
        decisions: [
          {
            topic: 'Recipe Ranking Pipeline',
            chosen: 'Indexed PostgreSQL COUNT(ingredient_id) top-150 pre-filter before Python scoring',
            rejected: 'Full SQLAlchemy ORM hydration across all 5,900+ recipes in Python',
            reason:
              'Pre-filtering top 150 candidates in <0.2s cut end-to-end ranking latency from 82.70s down to 1.15s (71.9x speedup) and reduced serialization memory by 97.5%.',
          },
          {
            topic: 'Multimodal Vision Reliability',
            chosen: 'Cascading Gemini Flash model fallback with strict 10s per-model timeouts',
            rejected: 'Blocking on a single vision endpoint without failover',
            reason:
              'Avoids single-model 429 rate-limit stalls, reducing vision inference latency from 63.60s down to 4.24s (15.0x faster).',
          },
        ],
      },
      challenges: [
        {
          title: 'Regional & Colloquial Ingredient Mismatches',
          problem:
            'Users and datasets refer to identical produce differently across English and Indian regional names (e.g., capsicum vs. bell pepper vs. shimla mirch; potato vs. aloo vs. batata), breaking exact string matches.',
          solution:
            'Built a canonical normalization and synonym clustering layer that strips prep adjectives and maps colloquial/regional variants to unified ingredient keys, alongside a 70+ pantry staple list so missing salt or oil never penalizes matches.',
        },
        {
          title: 'Irrelevant Medical Clickbait in Video Tutorials',
          problem:
            'Raw YouTube API queries for dish names returned ~40% health, diet, and medical clickbait instead of cooking walkthroughs.',
          solution:
            'Added title-token cleaning and negative keyword filtering (excluding treatment/diagnosis terms) to raise culinary tutorial precision to 100%.',
        },
      ],
      outcomes: [
        'Cut recipe ranking latency from 82.70s to 1.15s across 5,900+ recipes.',
        'Delivered 4.24s ingredient extraction from camera photos with dual Basket Maximization and Ready-to-Cook scoring modes.',
        'Shipped a 51.6 MB Flutter release APK with bounded filter sheets and zero RenderFlex overflow.',
      ],
    },
  },
  {
    slug: 'propquery',
    index: '02',
    year: '2026',
    role: 'Backend & Database Engineer',
    timeline: '08/2026 — Ongoing',
    domain: 'Relational Data · Clean Architecture',
    title: 'PropQuery: Property Management SQL Reporting System',
    cardSummary:
      'Clean-architecture FastAPI + PostgreSQL system executing 7 native SQL BI reports with covering B-Tree indexes and an audit-logged support state machine.',
    heroMetric: '7 native SQL BI reports',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React'],
    links: {
      github: 'https://github.com/dsayujya/propquery',
      live: null,
    },
    metrics: [
      { value: '7', label: 'Native PostgreSQL BI reports' },
      { value: 'Index-Only', label: 'Covering B-Tree scan optimization' },
      { value: '4 Layers', label: 'Route → Service → Repo → DB' },
    ],
    diagramId: 'propquery',
    diagramCaption:
      'React + Axios JWT client routes through FastAPI endpoints into Service and Repository layers, running raw SQLAlchemy text() CTE reports and covering-index queries against PostgreSQL.',
    snippet: {
      label: 'Covering Index & Revenue Aggregation (PostgreSQL)',
      language: 'sql',
      code: `CREATE INDEX ix_payments_covering
  ON payments (status, payment_date, amount);

SELECT
  TO_CHAR(payment_date, 'YYYY-MM') AS revenue_month,
  SUM(amount) AS total_revenue,
  COUNT(id) AS payment_count
FROM payments
WHERE status = 'completed'
GROUP BY TO_CHAR(payment_date, 'YYYY-MM')
ORDER BY revenue_month DESC;`,
    },
    sections: {
      context: [
        'Operational dashboards frequently suffer from two anti-patterns: leaking raw database queries into HTTP handlers and pulling thousands of rows into Python memory for simple aggregations.',
        'PropQuery models the complete property lifecycle—properties, units, tenants, leases, payments, and maintenance—while enforcing strict Clean Architecture boundaries and PostgreSQL-first reporting.',
      ],
      architecture: {
        summary:
          'Requests flow strictly through Route -> Service -> Repository -> Database, isolating Pydantic DTO validation, transactional state machines, and raw PostgreSQL analytical queries.',
        decisions: [
          {
            topic: 'Reporting Query Execution',
            chosen: 'Native PostgreSQL CTEs, JOINs, and CASE aggregations via SQLAlchemy text()',
            rejected: 'Loading relational records into ORM collections for Python aggregation',
            reason:
              'Executes 7 core reports (Occupancy, Rent Collection, Maintenance Performance, Monthly Revenue) inside the database engine in a single pass.',
          },
          {
            topic: 'High-Volume Payment Indexing',
            chosen: 'Composite covering B-Tree index ix_payments_covering(status, payment_date, amount)',
            rejected: 'Single-column status index causing random heap fetches at scale',
            reason:
              'Verified via EXPLAIN ANALYZE (with enable_seqscan = OFF) that PostgreSQL satisfies revenue aggregations directly from the B-Tree without reading table heap pages.',
          },
        ],
      },
      challenges: [
        {
          title: 'Enforcing Safe Support Ticket Transitions',
          problem:
            'Operational maintenance tickets could be updated out of order without leaving a trace of who escalated or closed an issue.',
          solution:
            'Implemented a strict state machine in SupportService enforcing OPEN -> INVESTIGATING -> RESOLVED transitions with automatic immutable audit trail entries.',
        },
        {
          title: 'Fast Deterministic Integration Testing',
          problem:
            'Running API integration tests against external PostgreSQL instances slows down local iteration.',
          solution:
            'Wired FastAPI dependency overrides in pytest to swap in an isolated in-memory SQLite session, covering CRUD validation, JWT auth, and audit trail state transitions.',
        },
      ],
      outcomes: [
        'Delivered 7 native SQL operational reports backed by a normalized relational schema.',
        'Documented query-plan optimization with EXPLAIN ANALYZE covering-index verification.',
        'Built a restrained React 19 + Tailwind v4 dashboard prioritizing tabular data density and JWT auth.',
      ],
    },
  },
  {
    slug: 'skillup',
    index: '03',
    year: '2026',
    role: 'Full-Stack & AI Engineer',
    timeline: '04/2026',
    domain: 'Semantic Search · EdTech Platform',
    title: 'SkillUp: AI-Based Learning Path Generator',
    cardSummary:
      'Full-stack React + Express + MongoDB platform indexing 230+ courses across 28 domains with a local ONNX sentence-transformer achieving sub-50ms semantic matching.',
    heroMetric: '< 50ms cosine similarity',
    stack: ['React', 'Node.js / Express', 'MongoDB', 'ONNX (MiniLM)'],
    links: {
      github: 'https://github.com/dsayujya/SkillUp',
      live: 'https://skill-up-drab.vercel.app/',
    },
    metrics: [
      { value: '< 50ms', label: 'Cosine similarity retrieval' },
      { value: '384-dim', label: 'Local all-MiniLM-L6-v2 vectors' },
      { value: '230+ / 28', label: 'Courses across 28 domains' },
    ],
    diagramId: 'skillup',
    diagramCaption:
      'React multi-role dashboards query Express REST APIs; an in-process @xenova/transformers ONNX singleton encodes user career goals into 384-dim Float32Arrays for sub-50ms cosine search.',
    snippet: {
      label: 'Local ONNX Embedding Singleton (Node.js)',
      language: 'js',
      code: `// Singleton pipeline cached in RAM (Xenova/all-MiniLM-L6-v2, 384-dim)
const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
const output = await extractor(goalText, { pooling: 'mean', normalize: true });
// Normalized Float32Array enables <50ms in-memory cosine dot-product retrieval`,
    },
    sections: {
      context: [
        'Keyword-only course search fails when learners describe career goals in plain language ("I want to build websites" vs. "HTML & CSS Fundamentals") rather than exact syllabus tags.',
        'SkillUp pairs role-based React dashboards (Learner, Counselor, Trainer) with an in-process semantic embedding engine that maps arbitrary career goals to structured learning roadmaps.',
      ],
      architecture: {
        summary:
          'An Express 5 + MongoDB backend serves multi-stage LearningPath documents, JWT/Google OAuth sessions, and a singleton @xenova/transformers ONNX inference service cached in RAM.',
        decisions: [
          {
            topic: 'Semantic Search Engine',
            chosen: 'Local ONNX runtime (@xenova/transformers, Xenova/all-MiniLM-L6-v2) in Node.js',
            rejected: 'Paid external embedding APIs or rigid keyword-alias matching',
            reason:
              'Eliminates per-query API costs and network latency while fitting within serverless memory limits (~23 MB model cached in /tmp/.cache).',
          },
          {
            topic: 'Vector Lookup Strategy',
            chosen: 'Normalized Float32Array in-memory cache with direct cosine dot-product',
            rejected: 'Operating a separate managed vector database for a few hundred courses',
            reason:
              'Achieves sub-50ms cosine similarity retrieval with zero extra infrastructure complexity.',
          },
        ],
      },
      challenges: [
        {
          title: 'Distinguishing Closely Related Technical Courses',
          problem:
            'Short course titles alone lacked enough semantic signal to separate overlapping topics like Docker containerization and CI/CD pipelines.',
          solution:
            'Built composite embedding documents concatenating course title, description, skill arrays, and domain metadata before mean-pooling into normalized 384-dim vectors.',
        },
        {
          title: 'Cold-Start Latency in Serverless Deployments',
          problem:
            'Initializing the ONNX pipeline on the first user request added 1–2s of cold-start latency and failed on read-only serverless filesystems.',
          solution:
            'Pre-warmed the singleton extractor during server startup and configured transformers env.cacheDir to write to os.tmpdir() for Vercel compatibility.',
        },
      ],
      outcomes: [
        'Indexed 230+ courses across 28 engineering domains with sub-50ms semantic career-goal matching.',
        'Shipped three role-tailored React views with Recharts progress tracking and YouTube lecture enrichment.',
        'Eliminated external LLM/embedding API dependencies by running 384-dim inference locally via ONNX.',
      ],
    },
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
