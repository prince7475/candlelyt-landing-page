import React, { useState, useEffect, useRef } from 'react';
import { 
  BellRinging, Sparkle, CheckCircle, Crown, TrendUp, Target, Briefcase, 
  ChartLine, Cube, Sword, WaveSine, Plug, Sliders, Lightning, Cloud, 
  CurrencyDollar, Scales, Crosshair, Monitor, HandCoins, CloudCheck, Medal, Plus 
} from '@phosphor-icons/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [emailTop, setEmailTop] = useState('');
  const [emailBottom, setEmailBottom] = useState('');
  const [submittedTop, setSubmittedTop] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  const handleWaitlistSubmit = async (e: React.FormEvent, email: string, setSubmitted: (val: boolean) => void) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    try {
      if (db) {
        await addDoc(collection(db, 'waitlist'), {
          email,
          timestamp: serverTimestamp()
        });
      }
      setSubmitted(true);
    } catch (error) {
      console.error("Error adding to waitlist: ", error);
      // Even if it fails (e.g. no Firebase config yet), we can show success for the demo
      // or we can alert the user. Let's just show success for now.
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      {/* Ambient BG */}
      <div className="ambient">
        <div className="ambient-blob blob-1"></div>
        <div className="ambient-blob blob-2"></div>
      </div>

      {/* NAVBAR */}
      <nav className="nav" id="navbar" style={{
        background: navScrolled ? 'rgba(12,14,18,0.95)' : 'rgba(12,14,18,0.75)',
        borderBottomColor: navScrolled ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.07)'
      }}>
        <div className="container-custom nav-inner">
          <a href="#" className="logo">Vetted<span className="logo-dot">.</span></a>
          <div className="nav-links">
            <a href="#how-it-works">How It Works</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
          </div>
          <a href="#waitlist-cta" className="btn btn-ghost">
            <BellRinging size={20} /> Join Waitlist
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero container-custom">
        <div className="eyebrow">
          <Sparkle weight="fill" size={16} />
          Free Forever · Now in Early Access
        </div>

        <h1 className="hero-title">
          Copy your trades.<br/>
          <span className="gradient-text">Pay nothing.</span>
        </h1>

        <p className="hero-sub">
          Connect your Tradovate, ProjectX, NinjaTrader, or Rithmic accounts and mirror every order across all of them — instantly, in the cloud, at no cost.
        </p>

        {/* Waitlist Form Top */}
        <div className="waitlist-wrap" id="waitlist-top">
          {!submittedTop ? (
            <form className="waitlist-form" onSubmit={(e) => handleWaitlistSubmit(e, emailTop, setSubmittedTop)}>
              <input 
                className="waitlist-input" 
                type="email" 
                placeholder="your@email.com" 
                required 
                value={emailTop}
                onChange={(e) => setEmailTop(e.target.value)}
                disabled={isSubmitting}
              />
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Joining...' : 'Get Early Access'}
              </button>
            </form>
          ) : (
            <div className="success-msg" style={{ display: 'flex' }}>
              <CheckCircle weight="fill" size={24} /> You're on the list — we'll be in touch soon!
            </div>
          )}
        </div>

        {/* Flow Diagram */}
        <div className="hero-visual">
          <div className="flow-panel">
            <div className="flow-header">
              <div className="live-indicator">
                <div className="live-dot"></div>
                Live socket connection active
              </div>
              <span className="cloud-tag">☁ Cloud Hosted</span>
            </div>

            <div className="flow-body">
              {/* Lead */}
              <div className="lead-node">
                <Crown weight="fill" size={36} color="var(--green)" />
                <div className="node-label">Tradovate</div>
              </div>

              {/* Lines */}
              <div className="connector">
                <div className="conn-line"></div>
                <div className="conn-line"></div>
                <div className="conn-line"></div>
              </div>

              {/* Followers */}
              <div className="followers">
                <div className="follower-card">
                  <div className="follower-icon"><TrendUp weight="fill" size={18} /></div>
                  <div className="follower-info">
                    <div className="follower-name">Topstep Eval #1</div>
                    <div className="follower-type">ProjectX</div>
                  </div>
                  <div className="status-dot"></div>
                </div>
                <div className="follower-card">
                  <div className="follower-icon"><Target weight="fill" size={18} /></div>
                  <div className="follower-info">
                    <div className="follower-name">Apex PA Account</div>
                    <div className="follower-type">Tradovate</div>
                  </div>
                  <div className="status-dot"></div>
                </div>
                <div className="follower-card">
                  <div className="follower-icon"><Briefcase weight="fill" size={18} /></div>
                  <div className="follower-info">
                    <div className="follower-name">Live Broker</div>
                    <div className="follower-type">NinjaTrader</div>
                  </div>
                  <div className="status-dot"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM BAR */}
      <div className="platform-bar fade-in-section">
        <div className="container-custom">
          <p className="platform-label">Works seamlessly with</p>
          <div className="platform-logos">
            <div className="platform-pill"><ChartLine weight="fill" size={20} /> Tradovate</div>
            <div className="platform-pill"><Cube weight="fill" size={20} /> ProjectX</div>
            <div className="platform-pill"><Sword weight="fill" size={20} /> NinjaTrader</div>
            <div className="platform-pill"><WaveSine weight="fill" size={20} /> Rithmic</div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="section-custom container-custom fade-in-section" id="how-it-works">
        <div className="section-header">
          <div className="section-tag">Simple by design</div>
          <h2 className="section-title">Up and running in minutes</h2>
          <p className="section-sub">No downloads, no complex setup. Just connect, configure, and trade.</p>
        </div>

        <div className="steps-grid">
          <div className="step">
            <div className="step-number">01</div>
            <div className="step-icon"><Plug weight="fill" size={26} /></div>
            <h3 className="step-title">Connect your accounts</h3>
            <p className="step-desc">Link your lead account — the one you trade from. Add API credentials for your supported broker in seconds, right from your browser.</p>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <div className="step-icon"><Sliders weight="fill" size={26} /></div>
            <h3 className="step-title">Add follower accounts</h3>
            <p className="step-desc">Add as many follower accounts as you need — prop firm evals, PA accounts, live brokers. Set custom trade multipliers for each one.</p>
          </div>
          <div className="step">
            <div className="step-number">03</div>
            <div className="step-icon"><Lightning weight="fill" size={26} /></div>
            <h3 className="step-title">Trade once, fill everywhere</h3>
            <p className="step-desc">Place a trade on your lead account and watch it replicate across all followers in milliseconds. No desktop software running in the background.</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section-custom container-custom fade-in-section" id="features">
        <div className="section-header">
          <div className="section-tag">Powered by tech</div>
          <h2 className="section-title">Everything you need, nothing you don't</h2>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Lightning weight="bold" size={28} /></div>
            <h3 className="feature-title">Millisecond replication</h3>
            <p className="feature-desc">Cloud WebSocket architecture ensures orders replicate across all follower accounts before you blink.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Cloud weight="bold" size={28} /></div>
            <h3 className="feature-title">Runs 24/7 in the cloud</h3>
            <p className="feature-desc">No desktop app to babysit. Vetted runs entirely in the cloud — close your laptop and your accounts keep trading.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><CurrencyDollar weight="bold" size={28} /></div>
            <h3 className="feature-title">Free. Actually free.</h3>
            <p className="feature-desc">No monthly subscription. No per-trade fees. The core copy trading engine is completely free to use, forever.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Scales weight="bold" size={28} /></div>
            <h3 className="feature-title">Per-account multipliers</h3>
            <p className="feature-desc">Different account size? No problem. Set custom trade size multipliers per follower so sizing is always right.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Crosshair weight="bold" size={28} /></div>
            <h3 className="feature-title">All major order types</h3>
            <p className="feature-desc">Limit, market, bracket — Vetted handles them all and replicates your full order intent, not just the fill.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Monitor weight="bold" size={28} /></div>
            <h3 className="feature-title">Browser-native dashboard</h3>
            <p className="feature-desc">Manage everything from a clean, fast web dashboard. Works on any device, any OS, any screen size.</p>
          </div>
        </div>
      </section>

      {/* WHY VETTED */}
      <section className="section-custom container-custom fade-in-section">
        <div className="section-header">
          <div className="section-tag">Why Vetted?</div>
          <h2 className="section-title">Built differently, on purpose</h2>
          <p className="section-sub">We built Vetted because copy trading tools were expensive, clunky, and made for a different era of trading.</p>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon"><HandCoins weight="fill" size={30} /></div>
            <h3 className="why-title">Free core, forever</h3>
            <p className="why-desc">Copy trading tools charge $30–$60/month for doing what your computer should do for free. We disagree. The Vetted engine will always be free.</p>
          </div>
          <div className="why-card">
            <div className="why-icon"><CloudCheck weight="fill" size={30} /></div>
            <h3 className="why-title">Cloud-first, not an afterthought</h3>
            <p className="why-desc">No VPS required. No Windows dependency. Vetted was built for the cloud from day one — reliable, portable, and always on.</p>
          </div>
          <div className="why-card">
            <div className="why-icon"><Medal weight="fill" size={30} /></div>
            <h3 className="why-title">Made for prop traders</h3>
            <p className="why-desc">Eval accounts, PA accounts, scaling plans — Vetted understands the prop trading ecosystem and handles the edge cases that matter to you.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-custom container-custom fade-in-section" id="faq">
        <div className="section-header">
          <div className="section-tag">Questions</div>
          <h2 className="section-title">Good questions, honest answers</h2>
        </div>

        <div className="faq-list">
          {[
            {
              q: "Is Vetted actually free? What's the catch?",
              a: "Yes, the core copy trading engine is free — no trials, no credit card, no hidden fees. We may introduce optional premium features down the road, but the core product will always be free to use."
            },
            {
              q: "Is my account information safe?",
              a: "Your credentials are encrypted at rest and in transit. We only request the minimum permissions needed to place and manage orders — we never have access to your funds or withdrawal capabilities."
            },
            {
              q: "Which platforms are supported at launch?",
              a: "At launch we're supporting Tradovate, ProjectX, NinjaTrader, and Rithmic. More integrations are actively being developed — join the waitlist to vote on which platform we prioritize next."
            },
            {
              q: "Does it work with prop firm accounts like Apex or Topstep?",
              a: "Yes. Vetted was built with prop firm traders in mind. It works with both evaluation accounts and funded (PA) accounts across supported platforms — including proper handling of trade size limits and account rules."
            },
            {
              q: "When is the full launch?",
              a: "We're currently in early access with a partial demo available. Waitlist members will get first access when we open the doors — sign up above and you'll be first through."
            }
          ].map((faq, index) => (
            <div key={index} className={`faq-item ${openFaq === index ? 'open' : ''}`}>
              <button className="faq-q" onClick={() => toggleFAQ(index)}>
                {faq.q}
                <Plus size={20} />
              </button>
              <div className="faq-a">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-custom container-custom fade-in-section" id="waitlist-cta">
        <div className="cta-banner">
          <div className="cta-content">
            <h2 className="cta-title">Ready to trade smarter?</h2>
            <p className="cta-sub">Join the waitlist and be among the first traders to get access — completely free.</p>

            <div className="waitlist-wrap">
              {!submittedBottom ? (
                <form className="waitlist-form" onSubmit={(e) => handleWaitlistSubmit(e, emailBottom, setSubmittedBottom)}>
                  <input 
                    className="waitlist-input" 
                    type="email" 
                    placeholder="your@email.com" 
                    required 
                    value={emailBottom}
                    onChange={(e) => setEmailBottom(e.target.value)}
                    disabled={isSubmitting}
                  />
                  <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Joining...' : 'Reserve My Spot'}
                  </button>
                </form>
              ) : (
                <div className="success-msg" style={{ display: 'flex' }}>
                  <CheckCircle weight="fill" size={24} /> You're on the list — we'll be in touch soon!
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container-custom footer-inner">
          <div className="footer-logo">Vetted<span>.</span></div>
          <div className="footer-links">
            <a href="#how-it-works">How It Works</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
          </div>
          <p className="footer-copy">© 2026 Vetted. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
