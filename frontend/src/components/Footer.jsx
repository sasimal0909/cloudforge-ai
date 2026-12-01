
import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

function Footer() {
  return (
    <footer className="cf-footer">
      <div className="cf-footer-main">
        <div className="cf-footer-brand">
          <Link to="/" className="cf-footer-logo">
            <span className="cf-footer-icon">
              <Zap size={19} fill="currentColor" />
            </span>
            CloudForge <span>AI</span>
          </Link>

          <p>
            Build, automate, and manage your workflows with
            a powerful cloud-based automation platform.
          </p>

          <div className="cf-social-links">
            <a
              href="https://github.com/sasimal0909/cloudforge-ai"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <span style={{ fontWeight: 700, fontSize: 15 }}>GH</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <span style={{ fontWeight: 700, fontSize: 15 }}>in</span>
            </a>
          </div>
        </div>

        <div className="cf-footer-links">
          <h4>Platform</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Get Started</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="cf-footer-links">
          <h4>Get Started</h4>
          <Link to="/">Home</Link>
          <Link to="/about">Our Platform</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
      </div>

      <div className="cf-footer-bottom">
        <p>© {new Date().getFullYear()} CloudForge AI. All rights reserved.</p>
        <p>Designed to simplify workflow automation.</p>
      </div>

      <style>{`
        .cf-footer {
          background: #111827;
          color: #cbd5e1;
          padding: 55px 28px 0;
        }

        .cf-footer-main {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 65px;
          padding-bottom: 45px;
        }

        .cf-footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: white;
          font-size: 21px;
          font-weight: 800;
          text-decoration: none;
        }

        .cf-footer-logo > span:last-child {
          color: #818cf8;
        }

        .cf-footer-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #4f46e5;
          color: white;
        }

        .cf-footer-brand p {
          max-width: 370px;
          color: #94a3b8;
          font-size: 14px;
          line-height: 1.8;
          margin: 18px 0;
        }

        .cf-social-links {
          display: flex;
          gap: 12px;
        }

        .cf-social-links a {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #374151;
          border-radius: 9px;
          color: #cbd5e1;
          transition: all 0.2s;
        }

        .cf-social-links a:hover {
          color: white;
          background: #4f46e5;
          border-color: #4f46e5;
        }

        .cf-footer-links {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .cf-footer-links h4 {
          color: white;
          font-size: 14px;
          margin: 5px 0 7px;
        }

        .cf-footer-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
        }

        .cf-footer-links a:hover {
          color: #a5b4fc;
        }

        .cf-footer-bottom {
          max-width: 1200px;
          margin: auto;
          border-top: 1px solid #293548;
          min-height: 65px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
        }

        .cf-footer-bottom p {
          color: #64748b;
          font-size: 12px;
          margin: 0;
        }

        @media (max-width: 700px) {
          .cf-footer {
            padding: 40px 20px 0;
          }

          .cf-footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 35px 20px;
          }

          .cf-footer-brand {
            grid-column: 1 / -1;
          }

          .cf-footer-bottom {
            padding: 18px 0;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
