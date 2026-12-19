# Cyware

A cyber security awareness web platform that helps people recognise **phishing**, **digital arrest scams** and **malicious apps**.

Features: suspicious text/URL scanner (rule-based Low/Medium/High risk), awareness pages, a topic-based cyber-safety quiz, and a personal dashboard.

> Cyware is an awareness and preliminary screening tool. It does not guarantee detection of every threat.

## Cyber Quiz

The quiz covers nine topics: phishing, digital-arrest scams, malicious apps, OTP scams, UPI/payment scams, fake jobs, investment scams, social engineering, and account security.

- Each topic has 40 verified multiple-choice questions.
- Each topic also has a first-person branching story with 15 decision nodes, three safer endings, and one bad ending. A playthrough takes 3–10 decisions; specific unsafe choices can end the story early.
- Bad outcomes use a red danger treatment. Consequences stay hidden until the ending, which includes a path recap and safer alternatives for unsafe choices.
- Only verified story graphs are playable. A story and all its nodes need valid review metadata, and the graph must pass structural validation. Story data and review metadata live in [`src/data/quizQuestions.ts`](src/data/quizQuestions.ts).
- Quiz progress and the best basic-quiz percentage are stored in the browser; they are not synced to Supabase. Story outcomes are not scored numerically.

Run `npm run build` and `npm run lint` to validate changes.

## Tech stack

React + Vite + TypeScript, Supabase (database), ESLint + Prettier.

## Getting started

1. Read **[TEAMMATE_GUIDE.md](TEAMMATE_GUIDE.md)** (setup, first PR, daily workflow).
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and fill in the values the team lead gives you. **Never commit `.env`.**
4. Run the app: `npm run dev`

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run lint` | Check code with ESLint |
| `npm run format` | Auto-format with Prettier |
| `npm run build` | Production build |

## Team

See [CONTRIBUTORS.md](CONTRIBUTORS.md). Rules for working together: [CONTRIBUTING.md](CONTRIBUTING.md).
