export interface Idea {
  tag: string
  title: string
  desc: string
  color: string
  code: string
}

export const ideas: Idea[] = [
  {
    tag: "Developer Productivity",
    title: "Natural Language Git Copilot",
    desc: "Describe a change in plain English — Claude Code writes the commit, generates a branch name, and drafts the PR description automatically.",
    color: "#6366f1",
    code: '$ claude "fix the auth token expiry bug and push"\n> Analyzing codebase...\n> Patching src/auth/token.js\n> Branch: fix/auth-token-expiry\n> PR: "Fix: refresh token not invalidated on logout"',
  },
  {
    tag: "Testing",
    title: "Auto Test Suite Generator",
    desc: "Point Claude Code at any function or module and it produces a full Jest / Pytest test suite with edge cases, mocks, and coverage commentary.",
    color: "#22c55e",
    code: "$ claude test src/utils/formatPrice.js\n\ndescribe('formatPrice', () => {\n  it('formats zero correctly', () => {\n    expect(formatPrice(0)).toBe('$0.00');\n  });\n  it('handles negative values', () => {\n    expect(formatPrice(-5)).toThrow();\n  });\n});",
  },
  {
    tag: "Security",
    title: "Real-time Vulnerability Scanner",
    desc: "A Claude Code hook that audits every file you save for OWASP Top 10 issues and suggests a secure fix inline, before you commit.",
    color: "#f43f5e",
    code: "# .claude/hooks/post-save.yml\non: file_save\nrun: claude scan --owasp-top10 $FILE\nblock_commit_on: critical\nreport: inline",
  },
  {
    tag: "Documentation",
    title: "Living Docs Generator",
    desc: "Watches your codebase for changes and continuously rewrites your README, JSDoc, and architecture diagrams to stay in sync with the code.",
    color: "#06b6d4",
    code: "# .claude/hooks/post-commit.yml\non: git_commit\nrun: claude docs sync\ntargets:\n  - README.md\n  - docs/architecture.md\n  - \"**/*.jsdoc\"",
  },
  {
    tag: "Onboarding",
    title: "Codebase Tour Guide",
    desc: "New hire? Ask Claude Code to walk you through any unfamiliar repo — it produces an interactive guided tour, glossary, and concept map.",
    color: "#f97316",
    code: "$ claude tour --repo ./payments-service\n\n[1/5] Entry point  → src/index.ts\n[2/5] Auth layer   → src/middleware/auth.ts\n[3/5] Core domain  → src/payments/\n[4/5] DB layer     → src/db/schema.ts\n[5/5] Tests        → __tests__/",
  },
  {
    tag: "Database",
    title: "Natural Language Schema Designer",
    desc: "Describe your data model in prose; Claude Code generates a normalised SQL schema, migrations, seed data, and an ER diagram.",
    color: "#eab308",
    code: '$ claude schema "users place orders, each order\n  has many line items, each tied to a product"\n\nCREATE TABLE users (id uuid PRIMARY KEY, ...);\nCREATE TABLE orders (id uuid, user_id uuid REFERENCES users);\nCREATE TABLE line_items (order_id uuid, product_id uuid, qty int);',
  },
  {
    tag: "Refactoring",
    title: "Technical Debt Triage Assistant",
    desc: "Scans the repo, ranks every TODO / code smell by impact, and opens bite-sized PRs one at a time so debt never feels overwhelming.",
    color: "#a855f7",
    code: "$ claude triage --repo .\n\n#1 [HIGH]   src/api/legacy.js:204 — god function, 340 LOC\n#2 [MEDIUM] src/utils/date.js:12  — moment.js deprecated\n#3 [LOW]    src/config.js:88     — TODO: remove feature flag\n\nOpening PR for #1...",
  },
  {
    tag: "API Design",
    title: "REST-to-SDK Scaffolder",
    desc: "Paste an OpenAPI spec; Claude Code generates a typed client SDK in your target language with retries, auth handling, and example snippets.",
    color: "#ec4899",
    code: "$ claude sdk --spec openapi.yaml --lang typescript\n\n// generated: src/sdk/client.ts\nexport const api = new ApiClient({\n  baseUrl: process.env.API_URL,\n  retries: 3,\n  auth: bearerAuth(process.env.API_KEY)\n});",
  },
  {
    tag: "Observability",
    title: "Intelligent Log Explainer",
    desc: "Pipe any stack trace or error log to Claude Code and get a root-cause analysis, a reproduction recipe, and a suggested patch — in seconds.",
    color: "#14b8a6",
    code: "$ cat error.log | claude explain\n\nRoot cause: NullPointerException in UserService.java:142\n  → session.getUser() returns null when JWT is expired\n\nReproduce: curl -H \"Authorization: Bearer <expired>\" /api/me\nFix: add null-check or refresh token before session lookup",
  },
  {
    tag: "Performance",
    title: "Bottleneck Profiler Agent",
    desc: "Claude Code reads profiler output, identifies hot paths, proposes algorithm improvements, and benchmarks before vs. after automatically.",
    color: "#fb923c",
    code: "$ claude profile --input perf.json\n\nHot path: renderTable() → 340ms (62% of budget)\n  Cause: O(n²) sort inside render loop\n  Fix:   pre-sort data before passing to component\n\nBenchmark: before 340ms → after 18ms  (94% faster)",
  },
  {
    tag: "Accessibility",
    title: "A11y Audit Bot",
    desc: "Crawls your UI components, flags WCAG violations, and rewrites the offending JSX with proper ARIA roles and keyboard navigation.",
    color: "#34d399",
    code: "$ claude a11y src/components/\n\n[FAIL] Button.jsx:14 — missing aria-label\n  Before: <button onClick={close}><X /></button>\n  After:  <button onClick={close} aria-label=\"Close dialog\"><X /></button>\n\n3 critical, 7 warnings found",
  },
  {
    tag: "Data Science",
    title: "Notebook Narrative Builder",
    desc: "Converts a raw Jupyter notebook into a polished, publishable report by inserting markdown explanations between every code cell.",
    color: "#60a5fa",
    code: "$ claude narrate analysis.ipynb --out report.ipynb\n\n## Data Cleaning\nWe removed 142 rows (3.1%) with missing values\nin the 'revenue' column using a threshold-based\nimputation strategy...\n\n[inserted between every code cell]",
  },
]
