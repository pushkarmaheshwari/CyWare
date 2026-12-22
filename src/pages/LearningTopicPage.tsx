import type { LearningTopic } from '../data/learningLessons';

type LearningTopicPageProps = {
  topic: LearningTopic;
  isCompleted: boolean;
  onBack: () => void;
  onToggleCompletion: () => void;
};

function getYoutubeVideoId(videoUrl: string) {
  if (!videoUrl.trim()) return null;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(videoUrl);
  } catch {
    return null;
  }

  const hostname = parsedUrl.hostname.toLowerCase();
  const youtubeHosts = [
    'youtube.com',
    'www.youtube.com',
    'm.youtube.com',
    'youtube-nocookie.com',
    'www.youtube-nocookie.com',
  ];

  let videoId: string | null = null;
  if (hostname === 'youtu.be' || hostname === 'www.youtu.be') {
    videoId = parsedUrl.pathname.slice(1).split('/')[0] ?? null;
  } else if (youtubeHosts.includes(hostname)) {
    if (parsedUrl.pathname === '/watch') {
      videoId = parsedUrl.searchParams.get('v');
    } else {
      videoId =
        parsedUrl.pathname.match(/^\/(?:embed|shorts)\/([A-Za-z0-9_-]{11})(?:\/|$)/)?.[1] ?? null;
    }
  }

  return videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : null;
}

function LearningTopicPage({
  topic,
  isCompleted,
  onBack,
  onToggleCompletion,
}: LearningTopicPageProps) {
  const videoUrl = topic.lesson.youtubeVideoUrl;
  const videoId = getYoutubeVideoId(videoUrl);
  const videoSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${topic.title} cyber safety`)}`;

  return (
    <section className="page-section section-wrap topic-detail-page">
      <button className="button-secondary topic-back" onClick={onBack}>
        ← All learning topics
      </button>

      <header className="topic-detail-heading">
        <span className="topic-detail-icon" aria-hidden="true">
          {topic.icon}
        </span>
        <div className="eyebrow">LEARN & PROTECT · TOPIC GUIDE</div>
        <h1>
          <span className="green-text">{topic.title}</span>
        </h1>
        <p>{topic.desc}</p>
      </header>

      <div className="topic-detail-summary">
        <article className="topic-detail-card panel">
          <span className="eyebrow">THE PROBLEM</span>
          <p>{topic.lesson.problem}</p>
        </article>
        <article className="topic-detail-card topic-example panel">
          <span className="eyebrow">REAL-LIFE EXAMPLE</span>
          <p className="topic-example-prompt">{topic.lesson.scenario.prompt}</p>
          <p>
            <strong>Safer response:</strong> {topic.lesson.scenario.response}
          </p>
          <small>Illustrative scenario based on common scam patterns.</small>
        </article>
      </div>

      <section className="topic-diagram panel" aria-labelledby="topic-diagram-heading">
        <div className="topic-detail-section-heading">
          <div className="eyebrow">FOLLOW THE FLOW</div>
          <h2 id="topic-diagram-heading">How the scam can unfold</h2>
        </div>
        <ol className="topic-flow">
          {topic.lesson.diagram.map((step, index) => (
            <li className="topic-flow-step" key={step}>
              <span className="topic-flow-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="topic-diagram-note">
          Pause the chain: verify the request through a separate, trusted channel before acting.
        </p>
      </section>

      <section className="topic-study" aria-label={`${topic.title} study notes`}>
        {topic.lesson.sections.map((section) => (
          <article className="topic-study-card panel" key={section.heading}>
            <h2>{section.heading}</h2>
            <ul>
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="topic-video panel" aria-labelledby="topic-video-heading">
        <div className="topic-detail-section-heading">
          <div className="eyebrow">WATCH & LEARN</div>
          <h2 id="topic-video-heading">Video explainer</h2>
        </div>
        {videoId ? (
          <div className="topic-video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              title={`${topic.title} video explainer`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="topic-video-placeholder">
            <span className="topic-video-play" aria-hidden="true">
              ▶
            </span>
            <p>
              {videoUrl.trim()
                ? 'This link is not a supported YouTube video URL. Use a standard watch, short, shorts, or embed link.'
                : 'No video has been added for this topic yet. Paste this topic’s YouTube link into its youtubeVideoUrl field.'}
            </p>
            <a href={videoSearchUrl} target="_blank" rel="noreferrer">
              Find explainers on YouTube ↗
            </a>
            <small>Check the channel and verify advice before acting on it.</small>
          </div>
        )}
      </section>

      {topic.lesson.source && (
        <a
          className="lesson-source topic-detail-source"
          href={topic.lesson.source.url}
          target="_blank"
          rel="noreferrer"
        >
          Official resource: {topic.lesson.source.label} ↗
        </a>
      )}

      <div className="topic-detail-actions">
        <button
          className={`button-primary ${isCompleted ? 'topic-completed-action' : ''}`}
          onClick={onToggleCompletion}
        >
          {isCompleted ? '✓ Completed · mark as not learned' : 'Mark lesson as learned'}
        </button>
      </div>
    </section>
  );
}

export default LearningTopicPage;
