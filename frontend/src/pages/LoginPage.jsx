
import Login from "../components/Login";
import {
  Sparkles,
  ArrowUpRight,
  Zap,
  ShieldCheck
} from "lucide-react";

function LoginPage() {
  return (
    <main className="login-page">

      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <nav className="navbar">
        <div className="brand">
          <div className="brand-symbol">
            <Zap size={23} fill="currentColor" />
          </div>

          <span>NEXORA<span className="brand-dot">.</span></span>
        </div>

        <div className="nav-right">
          <span className="nav-status">
            <span className="status-dot"></span>
            SYSTEM ONLINE
          </span>

          <div className="nav-divider"></div>

          <span className="nav-help">Help Center</span>
        </div>
      </nav>

      <section className="login-layout">

        <div className="hero-section">

          <div className="hero-badge">
            <Sparkles size={15} />
            <span>YOUR NEXT CHAPTER STARTS HERE</span>
          </div>

          <h1>
            Think beyond.
            <br />
            <span>Move forward.</span>
          </h1>

          <p className="hero-description">
            A smarter digital experience begins with a single sign in.
            Step into your workspace and make every moment count.
          </p>

          <div className="hero-features">

            <div className="feature-item">
              <div className="feature-icon green-feature">
                <ShieldCheck size={19} />
              </div>

              <div>
                <h4>Secure by design</h4>
                <p>Your access, your control.</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon red-feature">
                <Zap size={19} />
              </div>

              <div>
                <h4>Built for speed</h4>
                <p>Simple, smooth and seamless.</p>
              </div>
            </div>

          </div>

          <div className="hero-decoration">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit-core">
              <Zap size={48} fill="currentColor" />
            </div>
            <div className="orbit-particle particle-one"></div>
            <div className="orbit-particle particle-two"></div>
          </div>

          <div className="hero-bottom-text">
            <span>01 — ACCESS</span>
            <span>02 — EXPLORE</span>
            <span>03 — ACHIEVE</span>
          </div>

        </div>

        <div className="form-section">
          <Login />
        </div>

      </section>

      <footer className="page-footer">
        <p>© 2026 NEXORA. All rights reserved.</p>

        <div className="footer-right">
          <span>PRIVACY</span>
          <span>TERMS</span>
          <span className="footer-version">VERSION 1.0.0</span>
          <ArrowUpRight size={14} />
        </div>
      </footer>

    </main>
  );
}

export default LoginPage;
