# Project context (paste this into your AI tool)

**Project:** Cyware, a web app that teaches people about phishing, digital arrest scams and malicious apps, with a rule-based scanner for suspicious messages/URLs.

**Stack:** React + Vite + TypeScript, Supabase (database), ESLint + Prettier. Node 20.

**Pages:** Home, Scan (text/URL analysis), Awareness, Quiz, Dashboard.

**Quiz:** Nine topics, each with 40 verified MCQs and a first-person branching story. Stories have 15 nodes, three safer endings, and one bad ending; routes take 3–10 decisions. Only reviewed and graph-valid story content is playable. Quiz progress and best basic score are stored locally in the browser, not in Supabase. See [`docs/notes/feature-quiz.md`](docs/notes/feature-quiz.md) for implementation and review details.

**Planned folder structure (`src/`):**
- `pages/`: one file per page/route
- `components/`: reusable UI pieces
- `lib/detection/`: rule-based detection (keyword lists, URL pattern checks, risk scoring). Pure functions, easy to test.
- `data/`: awareness content and typed quiz questions/story graphs
- `services/`: Supabase client and database calls
- `types/`: shared TypeScript types

**Conventions:**
- TypeScript everywhere; avoid `any`.
- Function components and hooks; no class components.
- Small, focused files and functions. Detection logic stays out of React components.
- Risk levels are exactly `"low" | "medium" | "high"`.
- Format with Prettier, lint with ESLint before committing.

**Security rules:**
- Never hardcode secrets. Read config from `import.meta.env`; only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are used on the client.
- Never use or ask for the Supabase `service_role` key in front-end code.
- Enable Row Level Security on Supabase tables.
- The scanner is a preliminary check; results must include a note that it does not guarantee a message or link is safe.

**How to help me:** make small, reviewable changes; explain what you changed; don't rewrite unrelated files.
