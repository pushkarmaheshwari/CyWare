import React, { useEffect, useState } from 'react';
import Quiz from './pages/Quiz';
import { supabase } from './lib/supabase';

type Page = 'Home' | 'Threat Scanner' | 'Cyber Quiz' | 'Learn & Protect' | 'Dashboard' | 'Login';

type Topic = {
  icon: string;
  title: string;
  desc: string;
  tip: string;
};

type ThreatLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

type ScanDetails = {
  level: ThreatLevel;
  hostname: string;
  threatTypes: string[];
  indicators: string[];
  message: string;
  recommendation: string;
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

function App() {
  const [page, setPage] = useState<Page>('Home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [url, setUrl] = useState('');
  const [scanResult, setScanResult] = useState('');
  const [scanDetails, setScanDetails] = useState<ScanDetails | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanHistory, setScanHistory] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [bestScore, setBestScore] = useState<number>(0);
  const [user, setUser] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [authUserId, setAuthUserId] = useState<string | null>(null);
  const [isDashboardLoading, setIsDashboardLoading] = useState(false);
  const [isDashboardReady, setIsDashboardReady] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRequirements = [
    {
      label: 'At least 8 characters',
      met: password.length >= 8,
    },
    {
      label: 'One uppercase letter (A-Z)',
      met: /[A-Z]/.test(password),
    },
    {
      label: 'One lowercase letter (a-z)',
      met: /[a-z]/.test(password),
    },
    {
      label: 'One number (0-9)',
      met: /[0-9]/.test(password),
    },
    {
      label: 'One special character (@#$! etc.)',
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const passwordStrength = passwordRequirements.filter((requirement) => requirement.met).length;
  const [emailError, setEmailError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [loginMessage, setLoginMessage] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const displayName =
        session?.user.user_metadata?.full_name || session?.user.email?.split('@')[0] || '';

      setUser(displayName);
      setIsAuthenticated(!!session?.user);
      setAuthUserId(session?.user.id ?? null);
      if (session?.user) {
        setIsDashboardReady(false);
        setIsDashboardLoading(true);
      } else {
        setIsDashboardReady(false);
        setScanHistory([]);
        setCompleted([]);
        setBestScore(0);
        setIsDashboardLoading(false);
      }
      setIsAuthLoading(false);

      if (!session?.user) {
        setPage((currentPage) => (currentPage === 'Dashboard' ? 'Login' : currentPage));
        setMobileMenu(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (isAuthLoading || !authUserId) return;

    let isActive = true;

    const loadDashboard = async () => {
      const { data, error } = await supabase
        .from('user_dashboard')
        .upsert({ user_id: authUserId }, { onConflict: 'user_id' })
        .select('scan_history, completed_topics, best_score')
        .single();

      if (error) {
        console.error('Failed to load dashboard:', error);
        if (isActive) {
          setIsDashboardReady(false);
          setIsDashboardLoading(false);
        }
        return;
      }
      if (isActive) {
        setScanHistory(data.scan_history ?? []);
        setCompleted(data.completed_topics ?? []);
        setBestScore(data.best_score ?? 0);
        setIsDashboardReady(true);
        setIsDashboardLoading(false);
      }
    };

    void loadDashboard();

    return () => {
      isActive = false;
    };
  }, [authUserId, isAuthLoading]);

  useEffect(() => {
    if (!authUserId || !isDashboardReady) return;

    const saveDashboard = async () => {
      const { error } = await supabase
        .from('user_dashboard')
        .update({
          scan_history: scanHistory,
          completed_topics: completed,
          best_score: bestScore,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', authUserId);

      if (error) {
        console.error('Failed to save dashboard:', error);
      }
    };

    void saveDashboard();
  }, [authUserId, isDashboardReady, scanHistory, completed, bestScore]);

  const goTo = (nextPage: Page) => {
    if (nextPage === 'Dashboard' && (!isAuthenticated || isAuthLoading)) {
      setPage('Login');
    } else {
      setPage(nextPage);
    }

    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const checkUrl = async () => {
    const value = url.trim();

    setScanDetails(null);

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

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      setScanResult('Only HTTP and HTTPS website addresses are supported.');
      return;
    }

    const hostname = parsed.hostname.toLowerCase();

    setIsScanning(true);
    setScanResult('Scanning website for known threats...');

    try {
      const { data, error } = await supabase.functions.invoke('scan-url', {
        body: { url: parsed.href },
      });

      if (error) {
        throw error;
      }

      if (data?.status !== 'malicious' && data?.status !== 'no_known_threat') {
        throw new Error(data?.error || 'Unexpected response from the scanner.');
      }

      const threatTypes: string[] = Array.isArray(data.threatTypes)
        ? Array.from(
            new Set<string>(
              data.threatTypes.filter((item: unknown): item is string => typeof item === 'string'),
            ),
          )
        : [];

      const indicators: string[] = [];

      const suspiciousWords = ['login', 'verify', 'account', 'update', 'prize', 'gift', 'claim'];

      if (suspiciousWords.some((word) => hostname.includes(word))) {
        indicators.push('Contains potentially suspicious words in the domain');
      }

      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
        indicators.push('Uses an IP address instead of a domain name');
      }

      if (parsed.protocol === 'http:') {
        indicators.push('Uses an unencrypted HTTP connection');
      }

      const suspiciousTlds = ['.xyz', '.top', '.click', '.work', '.gq', '.tk'];

      if (suspiciousTlds.some((tld) => hostname.endsWith(tld))) {
        indicators.push('Uses a TLD sometimes associated with suspicious websites');
      }

      let level: ThreatLevel;
      let message: string;
      let recommendation: string;

      if (threatTypes.length > 1) {
        level = 'CRITICAL';
        message = 'Multiple categories of known threats were detected.';
        recommendation = 'Do not visit this website or enter any personal information.';
      } else if (threatTypes.length === 1) {
        level = 'HIGH';
        message = 'Google Safe Browsing identified a known threat.';
        recommendation =
          'Avoid this website. Do not download files or share sensitive information.';
      } else if (indicators.length > 0) {
        level = 'MEDIUM';
        message =
          'No known Google threats were found, but suspicious URL indicators were detected.';
        recommendation =
          'Proceed with caution. Verify the website independently before interacting with it.';
      } else {
        level = 'LOW';
        message = 'No known threats or suspicious URL indicators were detected.';
        recommendation =
          'No immediate warning indicators were found. Still verify the website before sharing sensitive information.';
      }

      setScanDetails({
        level,
        hostname,
        threatTypes,
        indicators,
        message,
        recommendation,
      });

      setScanResult('');
      setScanHistory((previous) => [hostname, ...previous].slice(0, 5));
    } catch (error) {
      console.error('URL scanning failed:', error);
      setScanResult('Unable to scan this website right now. Please try again later.');
    } finally {
      setIsScanning(false);
    }
  };

  const toggleTopic = (title: string) => {
    setCompleted((previous) =>
      previous.includes(title) ? previous.filter((item) => item !== title) : [...previous, title],
    );
  };

  const validateEmail = (value: string) => {
    const trimmedEmail = value.trim();

    if (!trimmedEmail) {
      setEmailError('Email address is required.');
      return false;
    }

    const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setEmailError('Enter a valid email address, e.g. name@gmail.com.');
      return false;
    }

    setEmailError('');
    return true;
  };

  const login = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginMessage('');

    if (!validateEmail(email)) {
      return;
    }

    if (!password.trim()) {
      setLoginMessage('Please enter your password.');
      return;
    }

    if (isSignup && passwordStrength < 5) {
      setLoginMessage('Please meet all requirements before creating your account.');
      return;
    }

    if (isSignup && !fullName.trim()) {
      setLoginMessage('Please enter your full name.');
      return;
    }

    setIsAuthenticating(true);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          setLoginMessage('Account created successfully!');
          setPassword('');
          goTo('Dashboard');
        } else {
          setLoginMessage(
            'Account created! Please check your email to confirm your account before signing in.',
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        setLoginMessage('Login successful!');
        setPassword('');
        goTo('Dashboard');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setLoginMessage(
        error instanceof Error ? error.message : 'Authentication failed. Please try again.',
      );
    } finally {
      setIsAuthenticating(false);
    }
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Logout failed:', error);
      setLoginMessage('Unable to sign out. Please try again.');
      return;
    }

    setEmail('');
    setPassword('');
    setFullName('');
    setLoginMessage('');
    goTo('Home');
  };

  const navItems: Page[] = ['Home', 'Threat Scanner', 'Cyber Quiz', 'Learn & Protect', 'Dashboard'];

  return (
    <div className="app-shell">
      <header className="navbar">
        <button className="brand" onClick={() => goTo('Home')} aria-label="CyWare home">
          <img src="/logo4.png" alt="CyWare Logo" className="brand-logo" />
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
                  <h3>Threat Scanner</h3>
                  <p>Check suspicious website addresses with our basic safety demo.</p>
                  <span className="card-link">Explore scanner →</span>
                </button>
                <button className="tool-card" onClick={() => goTo('Cyber Quiz')}>
                  <span className="tool-icon">✳</span>
                  <h3>Cyber Quiz</h3>
                  <p>Test your knowledge and discover how cyber-aware you are.</p>
                  <span className="card-link">Take the quiz →</span>
                </button>
                <button className="tool-card" onClick={() => goTo('Learn & Protect')}>
                  <span className="tool-icon">▤</span>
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
                Enter a website address to check it against Google Safe Browsing's known threat
                databse.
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
                <button className="button-primary" type="submit" disabled={isScanning}>
                  {isScanning ? 'Scanning...' : 'Check link →'}
                </button>
              </form>

              {scanResult && <div className="scan-result">{scanResult}</div>}

              {scanDetails && (
                <div className={`scan-result-card risk-${scanDetails.level.toLowerCase()}`}>
                  <div className="scan-result-header">
                    <div>
                      <span className="scan-result-label">CYWARE RISK ASSESSMENT</span>
                      <h3>{scanDetails.hostname}</h3>
                    </div>

                    <span className={`risk-badge risk-badge-${scanDetails.level.toLowerCase()}`}>
                      {scanDetails.level} RISK
                    </span>
                  </div>

                  <p className="scan-result-message">{scanDetails.message}</p>

                  {scanDetails.threatTypes.length > 0 && (
                    <div className="scan-result-section">
                      <strong>Detected threat categories</strong>
                      <ul>
                        {scanDetails.threatTypes.map((threat, index) => (
                          <li key={`${threat}-${index}`}>{threat}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scanDetails.indicators.length > 0 && (
                    <div className="scan-result-section">
                      <strong>Suspicious URL indicators</strong>
                      <ul>
                        {scanDetails.indicators.map((indicator, index) => (
                          <li key={`${indicator}-${index}`}>{indicator}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="scan-result-recommendation">
                    <strong>Recommended action</strong>
                    <p>{scanDetails.recommendation}</p>
                  </div>

                  <p className="scan-result-disclaimer">
                    Risk levels are CyWare classifications based on Google Safe Browsing results and
                    basic URL heuristics. A LOW risk result does not guarantee safety.
                  </p>
                </div>
              )}

              <div className="scanner-disclaimer">
                <span>ⓘ</span>
                Powered by Google Safe Browsing. No known threats does not guarantee that a website
                is completely safe.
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

        {page === 'Dashboard' && isAuthenticated && !isAuthLoading && (
          <section className="page-section section-wrap">
            {isDashboardLoading ? (
              <p>Loading your dashboard...</p>
            ) : !isDashboardReady ? (
              <p>Unable to load your dashboard. Please refresh the page.</p>
            ) : (
              <>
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
                      Review a topic, take the quiz, or check a suspicious link with the demo
                      scanner.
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
              </>
            )}
          </section>
        )}

        {page === 'Login' && (
          <section className="page-section section-wrap login-section">
            <div className="login-card panel">
              <img className="login-mark" src="/logo1.png" alt="CyWare Logo" />
              <div className="eyebrow">WELCOME TO CyWare</div>

              <h1>
                {isSignup ? (
                  <>
                    Create your <span className="green-text">account.</span>
                  </>
                ) : (
                  <>
                    Let's get <span className="green-text">started.</span>
                  </>
                )}
              </h1>

              <p className="muted">
                {isSignup
                  ? 'Join CyWare and start building safer browsing habits.'
                  : 'Sign in to access your personalized security dashboard.'}
              </p>

              <form className="login-form" noValidate onSubmit={login}>
                {isSignup && (
                  <>
                    <label htmlFor="fullName">Full name</label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                    />
                  </>
                )}

                <label htmlFor="email">Email address</label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    const value = event.target.value;
                    setEmail(value);

                    if (value.trim()) {
                      validateEmail(value);
                    } else {
                      setEmailError('');
                    }
                  }}
                  onBlur={() => {
                    if (email.trim()) validateEmail(email);
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={emailError ? 'input-error' : ''}
                />

                {emailError && <p className="field-error">{emailError}</p>}

                <label htmlFor="password">Password</label>

                <div className="password-field">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={isSignup ? 'Create a password' : 'Enter your password'}
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? '🙈' : '👁'}
                  </button>
                </div>

                {isSignup && password.length > 0 && (
                  <div className="password-strength">
                    <div className="strength-heading">
                      <span>Password strength</span>
                      <span>
                        {passwordStrength <= 2
                          ? 'Weak'
                          : passwordStrength === 3
                            ? 'Medium'
                            : passwordStrength === 4
                              ? 'Strong'
                              : 'Very Strong'}
                      </span>
                    </div>

                    <div className="strength-bars">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={
                            level <= passwordStrength
                              ? `strength-bar active strength-${passwordStrength}`
                              : 'strength-bar'
                          }
                        />
                      ))}
                    </div>

                    <div className="password-requirements">
                      {passwordRequirements.map((requirement) => (
                        <p
                          key={requirement.label}
                          className={requirement.met ? 'requirement-met' : ''}
                        >
                          <span>{requirement.met ? '✓' : '○'}</span>
                          {requirement.label}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  className="button-primary full-button"
                  type="submit"
                  disabled={isAuthenticating}
                >
                  {isAuthenticating
                    ? isSignup
                      ? 'Creating account...'
                      : 'Signing in...'
                    : isSignup
                      ? 'Create account →'
                      : 'Sign in →'}
                </button>
              </form>

              {loginMessage && (
                <div
                  className={`auth-message ${
                    /successfully|account created/i.test(loginMessage) ? 'success' : 'error'
                  }`}
                  role="status"
                >
                  {loginMessage}
                </div>
              )}

              <p className="auth-note">
                Your account is securely managed using Supabase Authentication.
              </p>

              <button
                type="button"
                className="text-button"
                onClick={() => {
                  setIsSignup((previous) => !previous);
                  setLoginMessage('');
                  setEmailError('');
                  setShowPassword(false);
                }}
              >
                {isSignup
                  ? 'Already have an account? Sign in'
                  : "Don't have an account? Create one"}
              </button>

              <button type="button" className="text-button" onClick={() => goTo('Home')}>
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
