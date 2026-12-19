import { useEffect, useRef, useState } from 'react';
import {
  getVerifiedQuestions,
  getVerifiedStory,
  isQuizTopicId,
  quizTopics,
} from '../data/quizQuestions';
import type { QuizTopicId, StoryPathEntry } from '../types/quiz';

type QuizMode = 'basic' | 'story';

type QuizProps = {
  bestScore: number;
  onFinish: (scorePercent: number) => void;
  onLearnMore: () => void;
};

type SavedQuizState = {
  topicId: QuizTopicId | null;
  mode: QuizMode | null;
  quizIndex: number;
  answers: number[];
  quizFinished: boolean;
  storyNodeId: string | null;
  selectedStoryChoiceId: string | null;
  storyPath: StoryPathEntry[];
  storyEndingId: string | null;
};

const QUIZ_STORAGE_KEY = 'CyWare-quiz-progress-v3';
const MAX_STORY_QUESTIONS = 10;

const EMPTY_QUIZ_STATE: SavedQuizState = {
  topicId: null,
  mode: null,
  quizIndex: 0,
  answers: [],
  quizFinished: false,
  storyNodeId: null,
  selectedStoryChoiceId: null,
  storyPath: [],
  storyEndingId: null,
};

function getStoryPathDestination(
  story: NonNullable<ReturnType<typeof getVerifiedStory>>,
  path: StoryPathEntry[],
): { nodeId: string | null; endingId: string | null } | null {
  if (path.length > MAX_STORY_QUESTIONS) return null;

  let destinationId = story.startNodeId;
  for (const step of path) {
    const node = story.nodes.find((candidate) => candidate.id === destinationId);
    if (!node || step.nodeId !== node.id) return null;

    const choice = node.choices.find((candidate) => candidate.id === step.choiceId);
    if (!choice) return null;
    destinationId = choice.nextNodeId;
  }

  if (story.endings.some((ending) => ending.id === destinationId)) {
    return path.length >= 3 ? { nodeId: null, endingId: destinationId } : null;
  }

  if (path.length >= MAX_STORY_QUESTIONS) return null;
  if (!story.nodes.some((node) => node.id === destinationId)) return null;
  return { nodeId: destinationId, endingId: null };
}

const readQuizState = (): SavedQuizState => {
  try {
    const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!saved) return EMPTY_QUIZ_STATE;

    const value = JSON.parse(saved) as Partial<SavedQuizState>;
    if (!isQuizTopicId(value.topicId) || (value.mode !== 'basic' && value.mode !== 'story')) {
      return EMPTY_QUIZ_STATE;
    }

    if (value.mode === 'basic') {
      const questions = getVerifiedQuestions(value.topicId);
      if (questions.length === 0) return EMPTY_QUIZ_STATE;

      const quizIndex =
        typeof value.quizIndex === 'number' && Number.isInteger(value.quizIndex)
          ? Math.min(Math.max(value.quizIndex, 0), questions.length - 1)
          : 0;
      const answers: number[] = [];

      if (Array.isArray(value.answers)) {
        for (const [index, answer] of value.answers.slice(0, quizIndex + 1).entries()) {
          if (
            index >= questions.length ||
            typeof answer !== 'number' ||
            !Number.isInteger(answer) ||
            answer < 0 ||
            answer >= questions[index].options.length
          ) {
            break;
          }
          answers.push(answer);
        }
      }

      return {
        ...EMPTY_QUIZ_STATE,
        topicId: value.topicId,
        mode: 'basic',
        quizIndex,
        answers,
        quizFinished: value.quizFinished === true && answers.length === questions.length,
      };
    }

    const story = getVerifiedStory(value.topicId);
    if (!story) return EMPTY_QUIZ_STATE;

    const storyPath = Array.isArray(value.storyPath) ? value.storyPath : [];
    if (
      storyPath.some(
        (step) => !step || typeof step.nodeId !== 'string' || typeof step.choiceId !== 'string',
      )
    ) {
      return EMPTY_QUIZ_STATE;
    }

    const destination = getStoryPathDestination(story, storyPath);
    if (!destination) return EMPTY_QUIZ_STATE;
    const currentNode = destination.nodeId
      ? story.nodes.find((node) => node.id === destination.nodeId)
      : undefined;
    const selectedChoiceId =
      currentNode &&
      typeof value.selectedStoryChoiceId === 'string' &&
      currentNode.choices.some((choice) => choice.id === value.selectedStoryChoiceId)
        ? value.selectedStoryChoiceId
        : null;

    return {
      ...EMPTY_QUIZ_STATE,
      topicId: value.topicId,
      mode: 'story',
      storyNodeId: destination.nodeId,
      selectedStoryChoiceId: selectedChoiceId,
      storyPath,
      storyEndingId: destination.endingId,
      quizFinished: destination.endingId !== null,
    };
  } catch {
    return EMPTY_QUIZ_STATE;
  }
};

export default function Quiz({ bestScore, onFinish, onLearnMore }: QuizProps) {
  const [quizState, setQuizState] = useState<SavedQuizState>(readQuizState);
  const [selectedTopicId, setSelectedTopicId] = useState<QuizTopicId | null>(null);
  const finishCalled = useRef(false);
  const currentTopicId = quizState.topicId ?? selectedTopicId;
  const activeTopic = quizTopics.find((topic) => topic.id === currentTopicId);
  const basicQuestions =
    quizState.topicId && quizState.mode === 'basic' ? getVerifiedQuestions(quizState.topicId) : [];
  const story =
    quizState.topicId && quizState.mode === 'story'
      ? getVerifiedStory(quizState.topicId)
      : undefined;
  const currentQuestion = basicQuestions[quizState.quizIndex];
  const selectedAnswer = quizState.answers[quizState.quizIndex] ?? null;
  const currentStoryNode = story?.nodes.find((node) => node.id === quizState.storyNodeId);
  const storyEnding = story?.endings.find((ending) => ending.id === quizState.storyEndingId);
  const basicScore = quizState.answers.reduce(
    (total, answer, index) => total + (answer === basicQuestions[index]?.answer ? 1 : 0),
    0,
  );

  useEffect(() => {
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizState));
  }, [quizState]);

  const startMode = (mode: QuizMode) => {
    if (!currentTopicId) return;

    if (mode === 'basic' && getVerifiedQuestions(currentTopicId).length === 0) return;
    if (mode === 'story' && !getVerifiedStory(currentTopicId)) return;

    finishCalled.current = false;
    if (mode === 'basic') {
      setQuizState({
        ...EMPTY_QUIZ_STATE,
        topicId: currentTopicId,
        mode,
      });
      return;
    }

    const verifiedStory = getVerifiedStory(currentTopicId);
    if (!verifiedStory) return;
    setQuizState({
      ...EMPTY_QUIZ_STATE,
      topicId: currentTopicId,
      mode,
      storyNodeId: verifiedStory.startNodeId,
    });
  };

  const startOver = () => {
    if (!quizState.topicId || !quizState.mode) return;
    startMode(quizState.mode);
  };

  const chooseBasicAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null || !currentQuestion) return;

    setQuizState((previous) => ({
      ...previous,
      answers: [...previous.answers.slice(0, previous.quizIndex), answerIndex],
    }));
  };

  const nextBasicQuestion = () => {
    if (selectedAnswer === null || basicQuestions.length === 0) return;

    if (quizState.quizIndex < basicQuestions.length - 1) {
      setQuizState((previous) => ({
        ...previous,
        quizIndex: previous.quizIndex + 1,
      }));
      return;
    }

    if (finishCalled.current) return;
    finishCalled.current = true;

    onFinish(Math.round((basicScore / basicQuestions.length) * 100));
    setQuizState((previous) => ({ ...previous, quizFinished: true }));
  };

  const chooseStoryChoice = (choiceId: string) => {
    if (!currentStoryNode) return;
    if (!currentStoryNode.choices.some((choice) => choice.id === choiceId)) return;
    setQuizState((previous) => ({ ...previous, selectedStoryChoiceId: choiceId }));
  };

  const continueStory = () => {
    if (!story || !currentStoryNode || !quizState.selectedStoryChoiceId) return;

    const selectedChoice = currentStoryNode.choices.find(
      (choice) => choice.id === quizState.selectedStoryChoiceId,
    );
    if (!selectedChoice) return;

    const storyPath = [
      ...quizState.storyPath,
      { nodeId: currentStoryNode.id, choiceId: selectedChoice.id },
    ];
    const destination = getStoryPathDestination(story, storyPath);
    if (!destination) return;

    setQuizState((previous) => ({
      ...previous,
      storyPath,
      storyNodeId: destination.nodeId,
      storyEndingId: destination.endingId,
      selectedStoryChoiceId: null,
      quizFinished: destination.endingId !== null,
    }));
  };

  const chooseAnotherTopic = () => {
    finishCalled.current = false;
    setSelectedTopicId(null);
    setQuizState(EMPTY_QUIZ_STATE);
  };

  const storyProgress = quizState.storyPath.length + (currentStoryNode ? 1 : 0);
  const storyRecap =
    story &&
    quizState.storyPath.map((step) => {
      const node = story.nodes.find((candidate) => candidate.id === step.nodeId);
      const choice = node?.choices.find((candidate) => candidate.id === step.choiceId);
      return node && choice ? { node, choice } : null;
    });

  return (
    <section className="page-section section-wrap">
      <div className="page-intro">
        <div className="eyebrow">PRACTISE SAFER ONLINE HABITS</div>
        <h1>
          Cyber <span className="green-text">Quiz.</span>
        </h1>
        <p>Choose a topic and test what you know with reviewed questions.</p>
      </div>

      {!activeTopic && (
        <div className="quiz-topic-grid">
          {quizTopics.map((topic) => {
            const basicCount = getVerifiedQuestions(topic.id).length;
            const hasStory = Boolean(getVerifiedStory(topic.id));
            const isAvailable = basicCount > 0 || hasStory;

            return (
              <button
                className="tool-card quiz-topic-card"
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                disabled={!isAvailable}
                aria-describedby={`quiz-topic-${topic.id}`}
              >
                <span className="tool-icon">{topic.icon}</span>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <span className="card-link" id={`quiz-topic-${topic.id}`}>
                  {basicCount}/40 basic · {hasStory ? 'Story ready' : 'Story in review'}
                </span>
              </button>
            );
          })}
          <p className="quiz-review-note" role="status">
            Story outcomes and choice consequences are revealed at the end of each challenge.
          </p>
        </div>
      )}

      {activeTopic && !quizState.mode && (
        <div className="quiz-panel panel">
          <div className="quiz-topic-heading">
            <span className="muted">{activeTopic.title}</span>
            <button className="button-secondary" onClick={chooseAnotherTopic}>
              All topics
            </button>
          </div>
          <div className="quiz-mode-grid">
            <button
              className="tool-card quiz-mode-card"
              onClick={() => startMode('basic')}
              disabled={getVerifiedQuestions(activeTopic.id).length === 0}
            >
              <span className="tool-icon">A</span>
              <h3>Basic MCQs</h3>
              <p>40 quick questions about the key safety habits for this topic.</p>
              <span className="card-link">
                {getVerifiedQuestions(activeTopic.id).length}/40 verified
              </span>
            </button>
            <button
              className="tool-card quiz-mode-card"
              onClick={() => startMode('story')}
              disabled={!getVerifiedStory(activeTopic.id)}
            >
              <span className="tool-icon">↗</span>
              <h3>Story challenge</h3>
              <p>A branching story with choices that shape how the situation unfolds.</p>
              <span className="card-link">
                {getVerifiedStory(activeTopic.id) ? 'Story ready' : 'Story in review'}
              </span>
            </button>
          </div>
        </div>
      )}

      {activeTopic && quizState.mode === 'basic' && currentQuestion && (
        <div className="quiz-panel panel">
          {!quizState.quizFinished ? (
            <>
              <div className="quiz-topic-heading">
                <span className="muted">{activeTopic.title} · Basic MCQs</span>
                <button className="button-secondary" onClick={chooseAnotherTopic}>
                  All topics
                </button>
              </div>
              <div className="quiz-topline">
                <span>
                  QUESTION {quizState.quizIndex + 1}{' '}
                  <span className="muted">/ {basicQuestions.length}</span>
                </span>
                <span className="green-text">
                  {Math.round(((quizState.quizIndex + 1) / basicQuestions.length) * 100)}% completed
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((quizState.quizIndex + 1) / basicQuestions.length) * 100}%`,
                  }}
                  role="progressbar"
                  aria-label="Quiz progress"
                  aria-valuemin={1}
                  aria-valuemax={basicQuestions.length}
                  aria-valuenow={quizState.quizIndex + 1}
                />
              </div>
              <h2 className="question-title">{currentQuestion.prompt}</h2>
              <div className="answer-list">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = currentQuestion.answer === index;
                  let className = 'answer-option';
                  if (selectedAnswer !== null && isCorrect) className += ' correct';
                  else if (isSelected) className += ' incorrect';

                  return (
                    <button
                      className={className}
                      key={option}
                      onClick={() => chooseBasicAnswer(index)}
                      disabled={selectedAnswer !== null}
                      aria-pressed={isSelected}
                      aria-label={`${String.fromCharCode(65 + index)}. ${option}`}
                    >
                      <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                      {option}
                      {selectedAnswer !== null && isCorrect && (
                        <span className="answer-mark">✓</span>
                      )}
                      {isSelected && !isCorrect && <span className="answer-mark">✕</span>}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="answer-explanation" role="status" aria-live="polite">
                  <strong>
                    {selectedAnswer === currentQuestion.answer ? 'Correct answer!' : 'Not quite!'}
                  </strong>
                  <p>{currentQuestion.explain}</p>
                </div>
              )}

              <div className="quiz-footer">
                <span className="muted">Choose the best answer.</span>
                <button
                  className="button-primary"
                  onClick={nextBasicQuestion}
                  disabled={selectedAnswer === null}
                >
                  {quizState.quizIndex === basicQuestions.length - 1
                    ? 'See my score →'
                    : 'Next question →'}
                </button>
              </div>
            </>
          ) : (
            <div className="quiz-complete">
              <div className="completion-icon">✳</div>
              <div className="eyebrow">QUIZ COMPLETED</div>
              <h2>
                You scored{' '}
                <span className="green-text">
                  {basicScore}/{basicQuestions.length}
                </span>
              </h2>
              <div className="score-number">
                {Math.round((basicScore / basicQuestions.length) * 100)}%
              </div>
              <p className="muted">Your best basic quiz score: {bestScore}%</p>
              <div className="hero-actions centered-actions">
                <button className="button-primary" onClick={startOver}>
                  Try again ↻
                </button>
                <button className="button-secondary" onClick={chooseAnotherTopic}>
                  Choose another topic
                </button>
                <button className="button-secondary" onClick={onLearnMore}>
                  Learn more →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTopic && quizState.mode === 'story' && story && currentStoryNode && (
        <div className="quiz-panel panel">
          <div className="quiz-topic-heading">
            <span className="muted">
              {activeTopic.title} · {story.title}
            </span>
            <button className="button-secondary" onClick={chooseAnotherTopic}>
              All topics
            </button>
          </div>
          <div className="story-intro">
            <strong>Scenario</strong>
            <p>{story.introduction}</p>
          </div>
          <div className="story-context">
            <div className="quiz-topline">
              <span>
                DECISION {storyProgress} <span className="muted">/ {MAX_STORY_QUESTIONS} MAX</span>
              </span>
              <span className="green-text">Your choices shape the outcome</span>
            </div>
            <p>{currentStoryNode.context}</p>
          </div>
          <h2 className="question-title">{currentStoryNode.prompt}</h2>
          <div className="answer-list">
            {currentStoryNode.choices.map((choice, index) => {
              const isSelected = quizState.selectedStoryChoiceId === choice.id;
              return (
                <button
                  className={`answer-option${isSelected ? ' selected' : ''}`}
                  key={choice.id}
                  onClick={() => chooseStoryChoice(choice.id)}
                  aria-pressed={isSelected}
                  aria-label={`${String.fromCharCode(65 + index)}. ${choice.text}`}
                >
                  <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                  {choice.text}
                </button>
              );
            })}
          </div>
          <div className="quiz-footer">
            <span className="muted">Consequences stay hidden until the story ends.</span>
            <button
              className="button-primary"
              onClick={continueStory}
              disabled={quizState.selectedStoryChoiceId === null}
            >
              Continue story →
            </button>
          </div>
        </div>
      )}

      {activeTopic && quizState.mode === 'story' && story && storyEnding && (
        <div className="quiz-panel panel">
          <div
            className={`quiz-complete${storyEnding.outcome === 'bad' ? ' story-ending-bad' : ''}`}
            role={storyEnding.outcome === 'bad' ? 'alert' : 'status'}
          >
            <div className="completion-icon" aria-hidden="true">
              {storyEnding.outcome === 'bad' ? '⚠' : '✳'}
            </div>
            <div className="eyebrow">
              {storyEnding.outcome === 'bad' ? 'DANGER OUTCOME' : 'SAFER OUTCOME'}
            </div>
            <h2>{storyEnding.title}</h2>
            <p>{storyEnding.narrative}</p>
            <p className="story-takeaway">{storyEnding.takeaway}</p>
          </div>
          <div className="story-recap">
            <h3>Your path: {quizState.storyPath.length} decisions</h3>
            {storyRecap?.map((step, index) =>
              step ? (
                <article className="story-recap-step panel" key={`${step.node.id}-${index}`}>
                  <span className="muted">DECISION {index + 1}</span>
                  <h4>{step.node.prompt}</h4>
                  <p className="story-chosen-action">{step.choice.text}</p>
                  <p className="story-consequence">{step.choice.consequence}</p>
                  {step.choice.saferAlternative && (
                    <p className="story-consequence">
                      Safer alternative: {step.choice.saferAlternative}
                    </p>
                  )}
                </article>
              ) : null,
            )}
          </div>
          <div className="hero-actions centered-actions">
            <button className="button-primary" onClick={startOver}>
              Play again ↻
            </button>
            <button className="button-secondary" onClick={chooseAnotherTopic}>
              Choose another topic
            </button>
            <button className="button-secondary" onClick={onLearnMore}>
              Learn more →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
