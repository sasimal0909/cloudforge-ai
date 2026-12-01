
import { Link, useLocation } from "react-router-dom";
import { Zap } from "lucide-react";

function Header() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="cf-header">
      <div className="cf-header-inner">
        <Link to="/" className="cf-brand">
          <span className="cf-brand-icon">
            <Zap size={21} fill="currentColor" />
          </span>
          <span>CloudForge<span className="cf-brand-ai"> AI</span></span>
        </Link>

        <nav className="cf-nav">
          <Link to="/" className={isActive("/") ? "active" : ""}>
            Home
          </Link>

          <Link to="/about" className={isActive("/about") ? "active" : ""}>
            About Us
          </Link>

          <Link to="/contact" className={isActive("/contact") ? "active" : ""}>
            Contact Us
          </Link>
        </nav>

        <div className="cf-header-actions">
          <Link to="/login" className="cf-login-link">
            Login
          </Link>

          <Link to="/register" className="cf-register-btn">
            Get Started
          </Link>
        </div>
      </div>

      <style>{`
        .cf-header {
          width: 100%;
          background: #ffffff;
          border-bottom: 1px solid #e9edf3;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .cf-header-inner {
          max-width: 1200px;
          height: 76px;
          margin: auto;
          padding: 0 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .cf-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #111827;
          text-decoration: none;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -0.7px;
        }

        .cf-brand-icon {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #4f46e5;
          color: white;
        }

        .cf-brand-ai {
          color: #4f46e5;
        }

        .cf-nav {
          display: flex;
          align-items: center;
          gap: 34px;
        }

        .cf-nav a,
        .cf-login-link {
          text-decoration: none;
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
          transition: color 0.2s;
        }

        .cf-nav a:hover,
        .cf-nav a.active,
        .cf-login-link:hover {
          color: #4f46e5;
        }

        .cf-header-actions {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .cf-register-btn {
          background: #4f46e5;
          color: white;
          text-decoration: none;
          padding: 11px 19px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 700;
          transition: background 0.2s;
        }

        .cf-register-btn:hover {
          background: #4338ca;
        }

        @media (max-width: 600px) {
          .cf-header-inner {
            padding: 0 16px;
            height: 68px;
            gap: 12px;
          }

          .cf-brand {
            font-size: 18px;
          }

          .cf-nav {
            gap: 14px;
          }

          .cf-nav a,
          .cf-login-link {
            font-size: 12px;
          }

          .cf-header-actions {
            gap: 10px;
          }

          .cf-register-btn {
            padding: 9px 11px;
            font-size: 12px;
          }
        }
      `}</style>
    </header>
  );
}

export default Header;
