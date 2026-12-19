import React, { useEffect, useState } from 'react';
import Quiz from './pages/Quiz';

type Page = 'Home' | 'Threat Scanner' | 'Cyber Quiz' | 'Learn & Protect' | 'Dashboard' | 'Login';

type Topic = {
  icon: string;
  title: string;
  desc: string;
  tip: string;
};

const topics: Topic[] = [
  {
    icon: '🎣',
    title: 'Phishing Attacks',
    desc: 'Recognise fake emails, messages and websites designed to steal your information.',
    tip: 'Check the sender, inspect links carefully, and never share passwords through messages.',
  },
  {
    icon: '🚨',
    title: 'Digital Arrest Scams',
    desc: 'Understand fake police and government calls that use fear to demand money.',
    tip: 'No legitimate police officer can digitally arrest you or demand money over a video call.',
  },
  {
    icon: '📱',
    title: 'Malicious Applications',
    desc: 'Learn how harmful apps can steal data or secretly access your device.',
    tip: 'Install apps only from trusted stores and review permissions before granting access.',
  },
  {
    icon: '🔐',
    title: 'OTP Scams',
    desc: 'Understand how criminals trick people into revealing one-time passwords.',
    tip: 'Never share your OTP, PIN or verification code with anyone.',
  },
  {
    icon: '💳',
    title: 'UPI & Payment Scams',
    desc: 'Stay alert to fake payment requests, QR code tricks and fraudulent transactions.',
    tip: 'You do not need to enter your UPI PIN to receive money.',
  },
  {
    icon: '💼',
    title: 'Fake Job Scams',
    desc: 'Spot fraudulent job offers that ask for registration or interview fees.',
    tip: 'Research the company and never pay someone to guarantee you a job.',
  },
  {
    icon: '📈',
    title: 'Investment Scams',
    desc: 'Recognise unrealistic returns, fake trading platforms and fraudulent schemes.',
    tip: 'Be suspicious of guaranteed profits and verify investment platforms.',
  },
  {
    icon: '🧠',
    title: 'Social Engineering',
    desc: 'Understand how scammers manipulate trust, urgency and emotions.',
    tip: 'Pause before acting on urgent requests, even when they appear to come from someone you know.',
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [page, setPage] = useState<Page>('Home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [url, setUrl] = useState('');
  const [scanResult, setScanResult] = useState('');
  const [scanHistory, setScanHistory] = useState<string[]>(() => readStorage('CyWare-scans', []));
  const [completed, setCompleted] = useState<string[]>(() => readStorage('CyWare-topics', []));
  const [bestScore, setBestScore] = useState<number>(() =>
    readStorage('CyWare-best-score-percent', 0),
  );
  const [user, setUser] = useState(() => localStorage.getItem('CyWare-user') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('CyWare-scans', JSON.stringify(scanHistory));
  }, [scanHistory]);

  useEffect(() => {
    localStorage.setItem('CyWare-topics', JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem('CyWare-best-score-percent', JSON.stringify(bestScore));
  }, [bestScore]);

  const goTo = (nextPage: Page) => {
    setPage(nextPage);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const checkUrl = () => {
    const value = url.trim();

    if (!value) {
      setScanResult('Please enter a website address first.');
      return;
    }

    let parsed: URL;

    try {
      parsed = new URL(
        value.startsWith('http://') || value.startsWith('https://') ? value : `https://${value}`,
      );
    } catch {
      setScanResult("That doesn't look like a valid website address. Please check it.");
      return;
    }

    const hostname = parsed.hostname.toLowerCase();
    const suspiciousWords = [
      'login',
      'verify',
      'secure',
      'account',
      'update',
      'free',
      'prize',
      'gift',
      'claim',
      'bank',
    ];

    const hasSuspiciousWord = suspiciousWords.some((word) => hostname.includes(word));
    const hasUnusualEnding = /\.(xyz|top|click|work|gq|tk)$/i.test(hostname);
    const isIpAddress = /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname);
    const isHttp = parsed.protocol === 'http:';

    const suspicious = hasSuspiciousWord || hasUnusualEnding || isIpAddress || isHttp;

    const result = suspicious
      ? `⚠️ Potential warning: ${hostname} has characteristics that deserve extra checking. Do not enter passwords, payment details or OTPs unless you independently verify the website.`
      : `✓ No obvious warning signs were detected in ${hostname} by this basic demo check. This does not prove the website is safe.`;

    setScanResult(result);
    setScanHistory((previous) => [hostname, ...previous].slice(0, 5));
  };

  const toggleTopic = (title: string) => {
    setCompleted((previous) =>
      previous.includes(title) ? previous.filter((item) => item !== title) : [...previous, title],
    );
  };

  const login = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setLoginMessage('Please enter both your email and password.');
      return;
    }

    const displayName = email.split('@')[0] || 'CyWare User';
    setUser(displayName);
    localStorage.setItem('CyWare-user', displayName);
    setLoginMessage("You're signed in to this demo!");
    setPassword('');
    goTo('Dashboard');
  };

  const logout = () => {
    localStorage.removeItem('CyWare-user');
    setUser('');
    setEmail('');
    goTo('Home');
  };

  const navItems: Page[] = ['Home', 'Threat Scanner', 'Cyber Quiz', 'Learn & Protect', 'Dashboard'];

  return (
    <div className="app-shell">
      <header className="navbar">
        <button className="brand" onClick={() => goTo('Home')} aria-label="CyWare home">
          <span className="brand-mark">C</span>
          <span>
            Cy<span className="green-text">Ware</span>
          </span>
        </button>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenu((open) => !open)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${mobileMenu ? 'nav-open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item}
              className={`nav-link ${page === item ? 'active' : ''}`}
              onClick={() => goTo(item)}
            >
              {item}
            </button>
          ))}
          {user ? (
            <button className="nav-cta" onClick={() => goTo('Dashboard')}>
              My Account
            </button>
          ) : (
            <button className="nav-cta" onClick={() => goTo('Login')}>
              Get Started <span>↗</span>
            </button>
          )}
        </nav>
      </header>

      <main>
        {page === 'Home' && (
          <>
            <section className="hero section-wrap">
              <div className="hero-content">
                <div className="eyebrow">
                  <span className="pulse-dot" />
                  YOUR DIGITAL SAFETY STARTS HERE
                </div>
                <h1>
                  Stay Safe.
                  <br />
                  Stay <span className="green-text">Smart.</span>
                </h1>
                <p className="hero-description">
                  The digital world is full of possibilities. Learn to explore it confidently with
                  the knowledge and tools to protect yourself from online threats.
                </p>
                <div className="hero-actions">
                  <button className="button-primary" onClick={() => goTo('Threat Scanner')}>
                    Explore Protection <span>↗</span>
                  </button>
                  <button className="button-secondary" onClick={() => goTo('Learn & Protect')}>
                    Start Learning <span>→</span>
                  </button>
                </div>
                <div className="hero-trust">
                  <span className="trust-icon">✓</span>
                  Simple. Practical. Made for everyone.
                </div>
              </div>

              <div className="hero-visual">
                <div className="visual-glow" />
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="floating-tag tag-top">
                  <span className="tag-icon">✦</span>
                  Digital protection
                </div>
                <div className="shield-art">
                  <div className="shield-inner">
                    <span className="shield-check">✓</span>
                  </div>
                </div>
                <div className="floating-tag tag-bottom">
                  <span className="status-dot" />
                  Your safety matters
                </div>
                <div className="visual-caption">PROTECT YOUR DIGITAL WORLD</div>
              </div>
            </section>

            <section className="stats section-wrap">
              <div className="stat-item">
                <strong>
                  24<span>/7</span>
                </strong>
                <p>Stay aware, stay protected</p>
              </div>
              <div className="stat-item">
                <strong>08</strong>
                <p>Essential safety topics</p>
              </div>
              <div className="stat-item">
                <strong>01</strong>
                <p>Smarter digital you</p>
              </div>
              <div className="stat-item stat-note">
                <span className="stat-sparkle">✳</span>
                <p>Knowledge is your strongest defence.</p>
              </div>
            </section>

            <section className="section-wrap home-tools">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">YOUR SAFETY TOOLKIT</div>
                  <h2>
                    Take control of your <span className="green-text">digital life.</span>
                  </h2>
                </div>
                <p>Everything you need to build safer online habits, all in one place.</p>
              </div>

              <div className="tool-grid">
                <button className="tool-card" onClick={() => goTo('Threat Scanner')}>
                  <span className="tool-icon">⌕</span>
                  <span className="tool-arrow">↗</span>
                  <h3>Threat Scanner</h3>
                  <p>Check suspicious website addresses with our basic safety demo.</p>
                  <span className="card-link">Explore scanner →</span>
                </button>
                <button className="tool-card" onClick={() => goTo('Cyber Quiz')}>
                  <span className="tool-icon">✳</span>
                  <span className="tool-arrow">↗</span>
                  <h3>Cyber Quiz</h3>
                  <p>Test your knowledge and discover how cyber-aware you are.</p>
                  <span className="card-link">Take the quiz →</span>
                </button>
                <button className="tool-card" onClick={() => goTo('Learn & Protect')}>
                  <span className="tool-icon">▤</span>
                  <span className="tool-arrow">↗</span>
                  <h3>Learn & Protect</h3>
                  <p>Explore common scams and learn practical ways to avoid them.</p>
                  <span className="card-link">Start learning →</span>
                </button>
              </div>
            </section>

            <section className="bottom-banner section-wrap">
              <div>
                <div className="eyebrow">A SMARTER WAY TO STAY SAFE</div>
                <h2>
                  Your first line of defence is <span className="green-text">awareness.</span>
                </h2>
                <p>Build safer habits one step at a time.</p>
              </div>
              <button className="button-primary" onClick={() => goTo('Learn & Protect')}>
                Start your journey <span>↗</span>
              </button>
            </section>
          </>
        )}

        {page === 'Threat Scanner' && (
          <section className="page-section section-wrap">
            <div className="page-intro">
              <div className="eyebrow">CHECK BEFORE YOU CLICK</div>
              <h1>
                Threat <span className="green-text">Scanner.</span>
              </h1>
              <p>
                Enter a website address to run a simple demonstration check for common warning
                signs.
              </p>
            </div>

            <div className="scanner-panel panel">
              <div className="scanner-icon">⌕</div>
              <h2>Is that link really safe?</h2>
              <p className="muted">Paste the website address below to get started.</p>
              <form
                className="scanner-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  checkUrl();
                }}
              >
                <span className="input-symbol">↗</span>
                <input
                  type="text"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://example.com"
                  aria-label="Website address"
                />
                <button className="button-primary" type="submit">
                  Check link →
                </button>
              </form>

              {scanResult && (
                <div
                  className={`scan-result ${scanResult.startsWith('⚠️') ? 'warning' : scanResult.startsWith('✓') ? 'safe' : ''}`}
                >
                  {scanResult}
                </div>
              )}

              <div className="scanner-disclaimer">
                <span>ⓘ</span>
                This is an educational demo, not a real-time security scanner. It cannot confirm
                whether a website is safe.
              </div>
            </div>

            <div className="info-grid">
              <div className="info-card">
                <span>01</span>
                <h3>Check the address</h3>
                <p>Look for misspellings, strange domain names and unexpected characters.</p>
              </div>
              <div className="info-card">
                <span>02</span>
                <h3>Think before clicking</h3>
                <p>Unexpected links sent through messages should always be treated carefully.</p>
              </div>
              <div className="info-card">
                <span>03</span>
                <h3>Never share secrets</h3>
                <p>Don't enter passwords, OTPs or banking details on unverified websites.</p>
              </div>
            </div>

            {scanHistory.length > 0 && (
              <div className="history-panel panel">
                <h3>Recent checks</h3>
                {scanHistory.map((item, index) => (
                  <div className="history-row" key={`${item}-${index}`}>
                    <span>↗ {item}</span>
                    <span className="muted">Demo check</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {page === 'Cyber Quiz' && (
          <Quiz
            bestScore={bestScore}
            onFinish={(finalScore) => setBestScore((previous) => Math.max(previous, finalScore))}
            onLearnMore={() => goTo('Learn & Protect')}
          />
        )}

        {page === 'Learn & Protect' && (
          <section className="page-section section-wrap">
            <div className="page-intro">
              <div className="eyebrow">KNOW THE RISKS. OWN YOUR SAFETY.</div>
              <h1>
                Learn & <span className="green-text">Protect.</span>
              </h1>
              <p>Explore common online threats and learn simple ways to protect yourself.</p>
            </div>

            <div className="learning-progress panel">
              <div>
                <span className="eyebrow">YOUR LEARNING JOURNEY</span>
                <h3>
                  {completed.length} of {topics.length} topics completed
                </h3>
              </div>
              <div className="learning-progress-right">
                <strong>{Math.round((completed.length / topics.length) * 100)}%</strong>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${(completed.length / topics.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="topic-grid">
              {topics.map((topic, index) => {
                const isDone = completed.includes(topic.title);
                return (
                  <article className={`topic-card ${isDone ? 'topic-done' : ''}`} key={topic.title}>
                    <div className="topic-card-top">
                      <span className="topic-icon">{topic.icon}</span>
                      <span className="topic-number">0{index + 1}</span>
                    </div>
                    <h3>{topic.title}</h3>
                    <p>{topic.desc}</p>
                    <div className="topic-tip">
                      <strong>SAFETY TIP</strong>
                      <p>{topic.tip}</p>
                    </div>
                    <button
                      className={`topic-button ${isDone ? 'completed-button' : ''}`}
                      onClick={() => toggleTopic(topic.title)}
                    >
                      {isDone ? '✓ Completed' : 'Mark as learned →'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {page === 'Dashboard' && (
          <section className="page-section section-wrap">
            <div className="page-intro">
              <div className="eyebrow">YOUR PERSONAL SPACE</div>
              <h1>
                Your <span className="green-text">Dashboard.</span>
              </h1>
              <p>Keep track of your learning and cyber safety progress.</p>
            </div>

            <div className="welcome-panel panel">
              <div>
                <div className="eyebrow">WELCOME BACK</div>
                <h2>{user ? `Hey, ${user}!` : 'Hey, cyber explorer!'}</h2>
                <p className="muted">Every safer click is a step in the right direction.</p>
              </div>
              <span className="welcome-symbol">✳</span>
            </div>

            <div className="dashboard-grid">
              <div className="dashboard-stat panel">
                <span className="dashboard-stat-icon">▤</span>
                <strong>
                  {completed.length}
                  <small>/{topics.length}</small>
                </strong>
                <p>Topics completed</p>
              </div>
              <div className="dashboard-stat panel">
                <span className="dashboard-stat-icon">✳</span>
                <strong>{bestScore}%</strong>
                <p>Best basic quiz score</p>
              </div>
              <div className="dashboard-stat panel">
                <span className="dashboard-stat-icon">⌕</span>
                <strong>{scanHistory.length}</strong>
                <p>Recent link checks</p>
              </div>
            </div>

            <div className="dashboard-columns">
              <div className="panel dashboard-list">
                <h3>Learning progress</h3>
                {topics.map((topic) => (
                  <div className="dashboard-topic" key={topic.title}>
                    <span>
                      {topic.icon} {topic.title}
                    </span>
                    <span className={completed.includes(topic.title) ? 'green-text' : 'muted'}>
                      {completed.includes(topic.title) ? 'Completed ✓' : 'Not started'}
                    </span>
                  </div>
                ))}
              </div>
              <div className="panel dashboard-side">
                <h3>Keep building good habits.</h3>
                <p>
                  Review a topic, take the quiz, or check a suspicious link with the demo scanner.
                </p>
                <button
                  className="button-primary full-button"
                  onClick={() => goTo('Learn & Protect')}
                >
                  Continue learning →
                </button>
                {user && (
                  <button className="logout-button" onClick={logout}>
                    Sign out
                  </button>
                )}
                {!user && (
                  <button className="logout-button" onClick={() => goTo('Login')}>
                    Sign in to demo
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {page === 'Login' && (
          <section className="page-section section-wrap login-section">
            <div className="login-card panel">
              <div className="login-mark">C</div>
              <div className="eyebrow">WELCOME TO CyWare</div>
              <h1>
                Let's get <span className="green-text">started.</span>
              </h1>
              <p className="muted">Sign in to your local demo dashboard.</p>
              <form className="login-form" onSubmit={login}>
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter any demo password"
                  required
                />
                <button className="button-primary full-button" type="submit">
                  Continue →
                </button>
              </form>
              {loginMessage && <p className="login-message">{loginMessage}</p>}
              <p className="login-note">
                Demo only: this form does not create a real account or authenticate with a server.
              </p>
              <button className="text-button" onClick={() => goTo('Home')}>
                ← Back to home
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner section-wrap">
          <button className="brand footer-brand" onClick={() => goTo('Home')}>
            <span className="brand-mark">C</span>
            <span>
              Cy<span className="green-text">Ware</span>
            </span>
          </button>
          <p>Stay aware. Stay secure. Stay in control.</p>
          <span className="footer-copy">
            © {new Date().getFullYear()} CyWare. Educational demo.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
