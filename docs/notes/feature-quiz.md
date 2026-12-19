# Topic-based quiz engine (step 1)

- **Author:** Pushkar Maheshwari
- **Branch:** feature/quiz
- **Date:** 2026-12-15

## What I built
Added a topic-based quiz engine for nine cyber-safety topics. Each topic has 40 basic MCQs and a first-person branching story graph with 15 decision nodes, three safer endings and one bad ending. Every route is limited to 3–10 decisions; specific unsafe choices can lead to early bad endings. Bad outcomes use a red danger treatment, and choice consequences stay hidden until the ending, which shows a recap of the player's path and safer alternatives for unsafe choices. The content owner manually attested to the basic questions and all branching story graphs. Verified items require reviewer attribution and can be verified either by manual attestation or with HTTPS sources.

## Files added or changed
- `src/types/quiz.ts`: topic IDs and draft/verified question types
- `src/data/quizQuestions.ts`: nine topics, 40 basic questions and one verified branching story graph per topic, plus verified-content filtering
- `src/pages/Quiz.tsx`: topic/mode picker, basic quiz flow, branching story traversal, saved paths and end-of-story recap
- `src/App.tsx`: quiz navigation and best-score percentage
- `src/index.css`: topic card layout and disabled states

## How to run or test it
1. `npm install`
2. `npm run dev`, then open http://localhost:5173
3. Open Cyber Quiz from the navbar. Basic MCQs and story modes are playable. Add a reviewer and either a manual-attestation record or HTTPS source review when verifying new content in `src/data/quizQuestions.ts`. Check branching, red bad endings, hidden consequences, the final path recap, progress, retry and saved progress.

## AI help used
AI helped implement the topic-based engine and draft the branching story graphs. The content owner manually reviewed and attested to the basic questions and all updated story graphs.

## Open questions for review
- Decide whether best scores should be tracked separately for each topic and quiz mode.
