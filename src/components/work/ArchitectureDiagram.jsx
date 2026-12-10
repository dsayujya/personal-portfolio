function ArrowDefs({ prefix }) {
  return (
    <defs>
      <marker
        id={`${prefix}-neutral`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--ink-secondary)" />
      </marker>
      <marker
        id={`${prefix}-accent`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--accent)" />
      </marker>
    </defs>
  );
}

export function ArchitectureDiagram({ diagramId, compact = false }) {
  const heightClass = compact ? 'h-36 sm:h-40' : 'h-auto';

  if (diagramId === 'smartcook') {
    return (
      <svg
        viewBox="0 0 760 260"
        role="img"
        aria-label="SmartCook multimodal recipe recommendation architecture diagram"
        className={`w-full ${heightClass} select-none`}
      >
        <ArrowDefs prefix="sc" />

        {/* Flutter */}
        <rect x="20" y="40" width="146" height="68" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
        <text x="93" y="69" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          Flutter Mobile
        </text>
        <text x="93" y="88" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono)">
          Camera + Filters
        </text>

        {/* FastAPI */}
        <rect x="216" y="32" width="256" height="84" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="344" y="62" textAnchor="middle" fill="var(--ink-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans)">
          FastAPI Scoring Engine
        </text>
        <rect x="234" y="74" width="220" height="28" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="344" y="92" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="500" fontFamily="var(--font-mono)">
          Top-150 Pre-Filter (1.15s)
        </text>

        {/* PostgreSQL */}
        <rect x="530" y="40" width="210" height="68" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
        <text x="635" y="69" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          PostgreSQL 16
        </text>
        <text x="635" y="88" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono)">
          5,900+ Recipes + 70+ Staples
        </text>

        {/* Gemini Vision */}
        <rect x="216" y="164" width="256" height="68" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="344" y="193" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          Gemini Vision Cascade
        </text>
        <text x="344" y="212" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono)">
          4.24s Failover + Synonyms
        </text>

        {/* YouTube Sanitizer */}
        <rect x="530" y="164" width="210" height="68" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
        <text x="635" y="193" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          YouTube Sanitizer
        </text>
        <text x="635" y="212" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono)">
          100% Culinary Tutorials
        </text>

        {/* Arrows */}
        <line x1="166" y1="74" x2="212" y2="74" stroke="var(--accent)" strokeWidth="1.5" className="animate-svg-flow" markerEnd="url(#sc-accent)" />
        <line x1="472" y1="74" x2="526" y2="74" stroke="var(--accent)" strokeWidth="1.5" className="animate-svg-flow" markerEnd="url(#sc-accent)" />
        <line x1="344" y1="116" x2="344" y2="160" stroke="var(--accent)" strokeWidth="1.5" className="animate-svg-flow" markerEnd="url(#sc-accent)" />
        <line x1="472" y1="98" x2="526" y2="188" stroke="var(--ink-secondary)" strokeWidth="1.25" strokeDasharray="4 4" markerEnd="url(#sc-neutral)" />
      </svg>
    );
  }

  if (diagramId === 'propquery') {
    return (
      <svg
        viewBox="0 0 760 260"
        role="img"
        aria-label="PropQuery clean architecture and SQL reporting diagram"
        className={`w-full ${heightClass} select-none`}
      >
        <ArrowDefs prefix="pq" />

        {/* React Client */}
        <rect x="20" y="42" width="150" height="68" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
        <text x="95" y="71" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          React 19 Client
        </text>
        <text x="95" y="90" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11" fontFamily="var(--font-mono)">
          Axios + JWT Guard
        </text>

        {/* FastAPI Clean Layers */}
        <rect x="220" y="32" width="256" height="88" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="348" y="61" textAnchor="middle" fill="var(--ink-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans)">
          FastAPI Clean Layers
        </text>
        <rect x="238" y="74" width="220" height="30" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="348" y="93" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="500" fontFamily="var(--font-mono)">
          Route → Service → Repository
        </text>

        {/* PostgreSQL */}
        <rect x="526" y="42" width="214" height="68" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="633" y="71" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          PostgreSQL Engine
        </text>
        <text x="633" y="90" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-mono)">
          7 SQL CTEs + Covering Index
        </text>

        {/* Support State Machine */}
        <rect x="220" y="166" width="256" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
        <text x="348" y="194" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          Support State Machine
        </text>
        <text x="348" y="213" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">
          OPEN → INVESTIGATING → RESOLVED
        </text>

        {/* Pytest */}
        <rect x="526" y="166" width="214" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
        <text x="633" y="194" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
          Audit &amp; Pytest Suite
        </text>
        <text x="633" y="213" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">
          Immutable Logs + SQLite
        </text>

        {/* Arrows */}
        <line x1="170" y1="76" x2="216" y2="76" stroke="var(--ink-secondary)" strokeWidth="1.25" markerEnd="url(#pq-neutral)" />
        <line x1="476" y1="76" x2="522" y2="76" stroke="var(--accent)" strokeWidth="1.5" className="animate-svg-flow" markerEnd="url(#pq-accent)" />
        <line x1="348" y1="120" x2="348" y2="162" stroke="var(--ink-secondary)" strokeWidth="1.25" markerEnd="url(#pq-neutral)" />
        <line x1="476" y1="199" x2="522" y2="199" stroke="var(--ink-secondary)" strokeWidth="1.25" strokeDasharray="4 4" markerEnd="url(#pq-neutral)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 260"
      role="img"
      aria-label="SkillUp local ONNX semantic course recommendation diagram"
      className={`w-full ${heightClass} select-none`}
    >
      <ArrowDefs prefix="su" />

      {/* React UI */}
      <rect x="20" y="42" width="150" height="68" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
      <text x="95" y="71" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
        React Dashboards
      </text>
      <text x="95" y="90" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">
        Learner · Counselor · Trainer
      </text>

      {/* Express + ONNX */}
      <rect x="218" y="32" width="262" height="88" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="349" y="61" textAnchor="middle" fill="var(--ink-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans)">
        Express + ONNX Runtime
      </text>
      <rect x="236" y="74" width="226" height="30" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="349" y="93" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="500" fontFamily="var(--font-mono)">
        all-MiniLM-L6-v2 (384-dim)
      </text>

      {/* Cosine Cache */}
      <rect x="532" y="42" width="208" height="68" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="636" y="71" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
        Vector Similarity
      </text>
      <text x="636" y="90" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-mono)">
        &lt; 50ms · 230+ Courses
      </text>

      {/* MongoDB */}
      <rect x="218" y="166" width="262" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
      <text x="349" y="194" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
        MongoDB + Mongoose
      </text>
      <text x="349" y="213" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">
        Paths · Enrollments · Activity
      </text>

      {/* Output */}
      <rect x="532" y="166" width="208" height="66" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.25" />
      <text x="636" y="194" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
        Roadmap &amp; Video Sync
      </text>
      <text x="636" y="213" textAnchor="middle" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="var(--font-mono)">
        28 Engineering Domains
      </text>

      {/* Arrows */}
      <line x1="170" y1="76" x2="214" y2="76" stroke="var(--ink-secondary)" strokeWidth="1.25" markerEnd="url(#su-neutral)" />
      <line x1="480" y1="76" x2="528" y2="76" stroke="var(--accent)" strokeWidth="1.5" className="animate-svg-flow" markerEnd="url(#su-accent)" />
      <line x1="349" y1="120" x2="349" y2="162" stroke="var(--ink-secondary)" strokeWidth="1.25" markerEnd="url(#su-neutral)" />
      <line x1="480" y1="199" x2="528" y2="199" stroke="var(--ink-secondary)" strokeWidth="1.25" strokeDasharray="4 4" markerEnd="url(#su-neutral)" />
    </svg>
  );
}
