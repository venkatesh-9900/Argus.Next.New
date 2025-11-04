"use client";
import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    /* ============================
       HERO FADE-IN
    ============================= */
    const onLoad = () => {
      const hero = document.querySelector('.hero-content');
      if (hero) setTimeout(() => hero.classList.add('visible'), 200);
    };
    window.addEventListener('load', onLoad);

    // THEME TOGGLE
const themeCheckbox = document.querySelector('.theme-switch__checkbox');
if (themeCheckbox) {
  themeCheckbox.addEventListener('change', () => {
    document.body.classList.toggle('light-mode', themeCheckbox.checked);
  });
}


    /* ============================
       UI CLICK SOUND
    ============================= */
    const uiClickSound = new Audio("data:audio/mp3;base64,//uQxAALAAAACwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//uQZAAKAAAABgAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgP//Z");
    uiClickSound.volume = 0.25;

    let audioCtx;
    function playClickSound() {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      else if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = 320;
      gain.gain.value = 0.15;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    }

    document.addEventListener('click', () => uiClickSound.play().catch(() => {}), { once: true });

    /* ============================
       SCROLL REVEAL
    ============================= */
    const reveal = (selector, threshold = 0.2) => {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
      }, { threshold });

      document.querySelectorAll(selector).forEach(el => obs.observe(el));
    };

    [
      '.agent-content', '.show-on-scroll', '.tab-content', '.edit-card',
      '.dev-process-container', '.tool-card', '.flexible-header',
      '.flexible-card', '.changelog-container', '.changelog-card',
      '.try-argus', '.footer.show-on-scroll'
    ].forEach(sel => reveal(sel));

    /* ============================
       VIDEO AUTO-PAUSE
    ============================= */
    const videos = document.querySelectorAll('video');
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => entry.isIntersecting ? entry.target.play() : entry.target.pause());
    }, { threshold: 0.3 });
    videos.forEach(v => videoObserver.observe(v));

    /* ============================
       LANGUAGE SELECTOR
    ============================= */
    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
      languageSelect.addEventListener('change', (e) => {
        console.log(`Language changed to: ${e.target.value}`);
      });
    }

    /* ============================
       MOBILE MENU
    ============================= */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');

    function toggleMenu() {
      try { uiClickSound.currentTime = 0; } catch {}
      playClickSound();

      mobileMenu.classList.toggle('show');
      const isOpen = mobileMenu.classList.contains('show');
      document.body.style.overflow = isOpen ? 'hidden' : 'auto';

      if (hamburger) hamburger.setAttribute('aria-expanded', String(isOpen));
      if (mobileMenu) mobileMenu.setAttribute('aria-hidden', String(!isOpen));

      hamburger.classList.toggle('active', isOpen);
    }

    if (hamburger) hamburger.addEventListener('click', toggleMenu);
    if (mobileClose) mobileClose.addEventListener('click', toggleMenu);

    if (mobileMenu) {
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          playClickSound();
          toggleMenu();
        });
      });
    }

    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <>
     
  
      {/* ========================= NAVBAR ========================== */}
      {/* ========================= NAVBAR ========================== */}
      <header className="navbar">
        <div className="logo">
          <img src="/img/logo.ai.jpeg" alt="Argus Logo" />
          <span>ARGUS</span>
        </div>

        <nav className="nav-links" aria-label="Primary">
          <a href="#">Features</a>
          <a href="#">Enterprise</a>
          <a href="#">Pricing</a>
          <a href="#">Resources</a>
        </nav>

        <div className="buttons">
          <button className="sign-in" onClick={() => window.location.href='/signup'}>Sign in</button>
          <button className="download">Download</button>

          <button className="hamburger" id="hamburger" aria-label="Open menu" aria-controls="mobileMenu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* ========================= MOBILE MENU ========================== */}
      <aside className="mobile-menu" id="mobileMenu" aria-hidden="true">
        <button id="mobileClose" className="mobile-close" aria-label="Close menu">×</button>
        <a href="#">Features</a>
        <a href="#">Enterprise</a>
        <a href="#">Pricing</a>
        <a href="#">Resources</a>
        <a href="/signup" className="mobile-signin">Sign in →</a>
      </aside>

      {/* ========================= HERO ========================== */}
     

      {/* ========================= MOBILE MENU ========================== */}
      <aside className="mobile-menu" id="mobileMenu" aria-hidden="true">
        <button id="mobileClose" className="mobile-close" aria-label="Close menu">×</button>
        <a href="#">Features</a>
        <a href="#">Enterprise</a>
        <a href="#">Pricing</a>
        <a href="#">Resources</a>
        <a href="/signup" className="mobile-signin">Sign in →</a>
      </aside>

      {/* ========================= HERO ========================== */}
      <main className="hero">
        <div className="hero-content">
          <p className="label">Features</p>
          <h1>The best way to build intelligence.</h1>
          <button className="cta">Download for Windows <span className="arrow">↓</span></button>
        </div>
      </main>

      {/* ========================= AGENT ========================== */}
      <section className="agent-section">
        <div className="agent-content">
          <div className="agent-text">
            <h2>Agent</h2>
            <p>Delegate coding tasks so you can focus on higher-level direction.</p>
          </div>
          <div className="agent-video">
            <video autoPlay loop muted playsInline>
              <source src="/videos/code.ai.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* ========================= FEATURES ========================== */}
      <section className="feature-section">

        <div className="feature-card show-on-scroll">
          <div className="feature-video">
            <video autoPlay loop muted playsInline>
              <source src="/videos/right.ai.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="feature-text">
            <h3>Codebase understanding</h3>
            <p>Argus’s codebase embedding model gives deep understanding and recall.</p>
          </div>
        </div>

        <div className="feature-card show-on-scroll middle-card">
          <div className="feature-text">
            <h3>Top model access</h3>
            <p>Choose freely between frontier models from OpenAI, Anthropic, Gemini, and xAI.</p>
          </div>
          <div className="feature-image">
            <img src="/img/models.ai.png" alt="Model access preview" />
          </div>
        </div>

        <div className="feature-card show-on-scroll">
          <div className="feature-video">
            <video autoPlay loop muted playsInline>
              <source src="/videos/left.ai.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="feature-text">
            <h3>Scoped changes</h3>
            <p>Make targeted edits or run terminal commands with natural language.</p>
          </div>
        </div>
      </section>

      {/* ========================= TAB ========================== */}
      <section className="tab-section">
        <div className="tab-content show-on-scroll">
          <div className="tab-text">
            <h2>Tab</h2>
            <p>Our custom autocomplete model predicts your next actions.</p>
          </div>
          <div className="tab-video">
            <video autoPlay loop muted playsInline>
              <source src="/videos/tab.ai.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* ========================= EDITS ========================== */}
      <section className="edits-section">
        <div className="edit-card show-on-scroll">
          <h3>Multi-line edits</h3>
          <p>Get suggested edits across multiple lines.</p>
          <div className="edit-media">
            <img src="/img/multi.ai.png" alt="" />
          </div>
        </div>

        <div className="edit-card show-on-scroll">
          <h3>Smart rewrites</h3>
          <p>Type naturally. Argus will finish your thought.</p>
          <div className="edit-media">
            <img src="/img/phone.ai.png" alt="" />
          </div>
        </div>

        <div className="edit-card show-on-scroll">
          <h3>Tab, Tab, Tab</h3>
          <p>Fly through edits at your cursor and across files.</p>
          <div className="edit-media">
            <img src="/img/tab.ai.png" alt="" />
          </div>
        </div>
      </section>

      {/* ========================= DEVELOPMENT PROCESS ========================== */}
      <section className="dev-process-section">
        <div className="dev-process-container show-on-scroll">
          <div className="dev-text">
            <h2>Across the entire<br />development process</h2>
            <p>Start tasks from Slack, issue tracker, mobile and more. Finish off in the IDE.</p>
            <a href="https://Argus.com" target="_blank" className="dev-link">Try agents on web and mobile ↗</a>
          </div>
          <div className="dev-image">
            <img src="/img/curser.ai.png" alt="" />
          </div>
        </div>
      </section>

      {/* ========================= TOOLS ========================== */}
      <section className="tools-section">
        <div className="tool-card show-on-scroll" style={{"--delay": "0s"}}>
          <h3>IDE</h3>
          <p>Manual to agentic coding, in one familiar editor.</p>
          <a href="#" className="tool-link">Download →</a>
          <div className="tool-image">
            <img src="/img/ide.ai.png" alt="" />
          </div>
        </div>

        <div className="tool-card show-on-scroll" style={{"--delay": "0.2s"}}>
          <h3>CLI</h3>
          <p>Run agents in any terminal or script.</p>
          <a href="#" className="tool-link">Learn more →</a>
          <div className="tool-image">
            <img src="/img/cli.ai.png" alt="" />
          </div>
        </div>

        <div className="tool-card show-on-scroll" style={{"--delay": "0.4s"}}>
          <h3>Review with Bugbot</h3>
          <p>Identify issues, fix in one click.</p>
          <a href="#" className="tool-link">Learn more →</a>
          <div className="tool-image">
            <img src="/img/review.ai.png" alt="" />
          </div>
        </div>
      </section>

      {/* ========================= FLEXIBLE ========================== */}
      <section className="flexible-section">
        <div className="flexible-header show-on-scroll">
          <h2>Powerfully, yet flexible</h2>
          <p>Configure Cursor so you can do your best work.</p>
        </div>

        <div className="flexible-grid">

          <div className="flexible-card show-on-scroll" style={{"--delay": "0s"}}>
            <h3>1-click import</h3>
            <p>Import extensions, themes, and keybindings directly from VS Code.</p>
            <div className="flexible-image"><img src="/img/import.ai.png" alt="" /></div>
          </div>

          <div className="flexible-card show-on-scroll" style={{"--delay": "0.15s"}}>
            <h3>MCP servers</h3>
            <p>Connect external tools and data sources directly to Cursor.</p>
            <div className="flexible-image"><img src="/img/mcp.ai.png" alt="" /></div>
          </div>

          <div className="flexible-card show-on-scroll" style={{"--delay": "0.3s"}}>
            <h3>Rules & memories</h3>
            <p>Customize how the models behave with reusable, scoped instructions.</p>
            <div className="flexible-image"><img src="/img/rules.ai.png" alt="" /></div>
          </div>

          <div className="flexible-card show-on-scroll" style={{"--delay": "0.45s"}}>
            <h3>Custom commands</h3>
            <p>Use and manage reusable prompts within your team.</p>
            <div className="flexible-image"><img src="/img/custom.ai.png" alt="" /></div>
          </div>

        </div>
      </section>

      {/* ========================= CHANGELOG + CTA ========================== */}
      <section className="changelog-section">
        <div className="changelog-container show-on-scroll">
          <h2 className="changelog-title">Changelog</h2>

          <div className="changelog-grid">
            <div className="changelog-card show-on-scroll" style={{"--delay": "0s"}}>
              <div className="changelog-meta"><span className="version">1.7</span><span className="date">Sep 29, 2025</span></div>
              <p>Browser Controls, Plan Mode, and Hooks</p>
            </div>

            <div className="changelog-card show-on-scroll" style={{"--delay": "0.15s"}}>
              <div className="changelog-meta"><span className="version">1.6</span><span className="date">Sep 12, 2025</span></div>
              <p>Slash commands, summarization, and improved Agent terminal</p>
            </div>

            <div className="changelog-card show-on-scroll" style={{"--delay": "0.3s"}}>
              <div className="changelog-meta"><span className="version">1.5</span><span className="date">Aug 22, 2025</span></div>
              <p>Linear integration, improved Agent terminal, and OS notifications</p>
            </div>

            <div className="changelog-card show-on-scroll" style={{"--delay": "0.45s"}}>
              <div className="changelog-meta"><span className="version">1.4</span><span className="date">Aug 7, 2025</span></div>
              <p>Improved Agent tools, steerability, and usage visibility</p>
            </div>
          </div>

          <a href="#" className="changelog-link">See what’s new in Argus →</a>
        </div>

        <div className="try-argus show-on-scroll">
          <h2>Try Argus now.</h2>
          <button className="download-btn">Download for Windows ↓</button>
        </div>
      </section>

      {/* ========================= FOOTER ========================== */}
      <footer className="footer show-on-scroll">
        <div className="footer-top">
          <div className="footer-left">
            <img src="/img/logo.ai.jpeg" alt="Argus Logo" className="footer-logo" />
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Enterprise</a>
              <a href="#">Bugbot</a>
              <a href="#">CLI</a>
              <a href="#">Pricing</a>
            </div>

            <div className="footer-column">
              <h4>Resources</h4>
              <a href="#">Download</a>
              <a href="#">Web Agents</a>
              <a href="#">Changelog</a>
              <a href="#">Docs</a>
              <a href="#">Forum</a>
              <a href="#">Status</a>
            </div>

            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
              <a href="#">Community</a>
              <a href="#">Students</a>
              <a href="#">Brand</a>
            </div>

            <div className="footer-column">
              <h4>Legal</h4>
              <a href="/terms">Terms of Service</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/contact">Contact</a>
              <a href="/support">Support</a>
            </div>

            <div className="footer-column">
              <h4>Connect</h4>
              <a href="#">X</a>
              <a href="#">LinkedIn</a>
              <a href="#">YouTube</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-left-text">
            <p>© 2025 Argus Intelligence, Inc.</p>
            <p>🛡️ SOC 2 Certified</p>
          </div>

          <div className="footer-controls">
            <label className="theme-switch">
  <input className="theme-switch__checkbox" type="checkbox" />
  <div className="theme-switch__container">
    <div className="theme-switch__clouds"></div>
    <div className="theme-switch__stars-container">
      <svg fill="none" viewBox="0 0 144 55">
        <path
          fill="currentColor"
          clipRule="evenodd"
          fillRule="evenodd"
          d="M135.831 3.00688C135.055 3.85027 ..."
        />
      </svg>
    </div>
    <div className="theme-switch__circle-container">
      <div className="theme-switch__sun-moon-container">
        <div className="theme-switch__moon">
          <div className="theme-switch__spot"></div>
          <div className="theme-switch__spot"></div>
          <div className="theme-switch__spot"></div>
        </div>
      </div>
    </div>
    <div className="theme-switch__shooting-star"></div>
    <div className="theme-switch__shooting-star-2"></div>
    <div className="theme-switch__meteor"></div>
    <div className="theme-switch__stars-cluster">
      <div className="star"></div><div className="star"></div>
      <div className="star"></div><div className="star"></div>
      <div className="star"></div>
    </div>
    <div className="theme-switch__aurora"></div>
    <div className="theme-switch__comets">
      <div className="comet"></div>
      <div className="comet"></div>
    </div>
  </div>
</label>


            <select id="language-select" className="footer-select">
              <option value="en" defaultChecked>English</option>
              <option value="hi">Hindi</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </div>
        </div>
      </footer>

    </>
  );
}
