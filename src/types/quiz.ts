export type QuizTopicId =
  | 'phishing'
  | 'digital-arrest'
  | 'malicious-apps'
  | 'otp-scams'
  | 'upi-payment-scams'
  | 'fake-jobs'
  | 'investment-scams'
  | 'social-engineering'
  | 'account-security';

export type QuizTopic = {
  id: QuizTopicId;
  title: string;
  description: string;
  icon: string;
};

export type QuizVerification =
  | {
      reviewer: string;
      method: 'manual-attestation';
      sources: [];
    }
  | {
      reviewer: string;
      method: 'source-review';
      sources: [{ label: string; url: string }, ...{ label: string; url: string }[]];
    };

type QuizReviewStatus =
  | { status: 'draft'; verification?: never }
  | { status: 'verified'; verification: QuizVerification };

type QuizQuestionContent = {
  id: string;
  topicId: QuizTopicId;
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
};

export type BasicQuizQuestion = QuizQuestionContent &
  QuizReviewStatus & {
    kind: 'basic';
  };

export type QuizQuestion = BasicQuizQuestion;

export type StoryChoice = {
  id: string;
  text: string;
  nextNodeId: string;
  consequence: string;
  risk: 'safe' | 'unsafe';
  saferAlternative?: string;
};

export type StoryPathEntry = {
  nodeId: string;
  choiceId: string;
};

export type StoryQuestionNode = {
  id: string;
  context: string;
  prompt: string;
  choices: [StoryChoice, StoryChoice, StoryChoice];
} & QuizReviewStatus;

export type StoryEnding = {
  id: string;
  title: string;
  narrative: string;
  takeaway: string;
  outcome: 'good' | 'bad';
};

export type QuizStory = QuizReviewStatus & {
  id: string;
  topicId: QuizTopicId;
  title: string;
  introduction: string;
  startNodeId: string;
  nodes: StoryQuestionNode[];
  endings: StoryEnding[];
};
