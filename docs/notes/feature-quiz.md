# Topic-based quiz engine

- **Author:** Pushkar Maheshwari
- **Branch:** feature/quiz
- **Date:** 2026-12-15

## What it does

The quiz covers nine topics: phishing, digital-arrest scams, malicious apps, OTP scams, UPI/payment scams, fake jobs, investment scams, social engineering, and account security. Each topic has 40 basic MCQs (360 total) and a first-person branching story graph with 15 decision nodes, three safer endings, and one bad ending. Every route is limited to 3–10 decisions; specific unsafe choices can lead to an early bad ending. Bad outcomes have a red danger treatment. Choice consequences stay hidden until the ending, which shows a path recap and safer alternatives for unsafe choices.

The content owner manually reviewed and attested to the basic questions and all story graphs. Basic quizzes score answers and save the best percentage. Story outcomes are narrative and are not numerically scored. Quiz progress and the best basic score use browser local storage and do not sync to Supabase.

## Content and review workflow

- `src/data/quizQuestions.ts` contains the question bank, story graphs, and review metadata.
- `src/types/quiz.ts` defines the topic, question, story-node, choice, ending, and review types.
- `getVerifiedQuestions(topicId)` returns only verified basic questions.
- `getVerifiedStory(topicId)` returns a story only when the story and all 15 nodes have valid review metadata and the graph passes validation (15 nodes, four reachable endings, no cycles, route length 3–10, and an unsafe early ending).
- Review metadata supports manual attestation or HTTPS source review. New or edited content must remain draft until reviewed; changing a verified story requires its story and nodes to be reviewed again.

## Files added or changed
- `src/types/quiz.ts`: topic IDs, review metadata, and basic/story graph types
- `src/data/quizQuestions.ts`: nine topic banks and story graphs, review attestations, verified-content filtering, and graph validation
- `src/pages/Quiz.tsx`: topic/mode picker, basic quiz flow, branching story traversal, saved progress, and ending recap
- `src/App.tsx`: quiz navigation and best-basic-score storage
- `src/index.css`: quiz layouts and red bad-ending treatment
- `README.md`, `CONTEXT.md`, and `AI_Guide.md`: project-level quiz features, review gating, and local-only persistence
- `docs/notes/feature-home-page.md`: clarifies that quiz progress is local until backend synchronization is added

## How to run or test it

1. `npm install`
2. `npm run dev`, then open http://localhost:5173.
3. Open Cyber Quiz from the navbar. Choose a topic and start Basic MCQs or Story Challenge. Try safer routes and unsafe early-ending choices; check the bad-ending display, hidden consequences, path recap, restart, and saved progress.

Validation results:
- `npm run build` — passed
- `npm run lint` — passed
- `npx prettier --check src/types/quiz.ts src/data/quizQuestions.ts src/pages/Quiz.tsx src/index.css docs/notes/feature-quiz.md` — passed

## AI help used
AI helped implement the topic-based engine and draft the branching story graphs. The content owner manually reviewed and attested to the basic questions and all updated story graphs.

## Open questions for review
- Decide whether best basic-quiz scores should be tracked separately by topic.
