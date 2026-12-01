
import { Link } from "react-router-dom";
import {
  Zap,
  Workflow,
  Cloud,
  ShieldCheck,
  ArrowRight,
  Code2,
  Activity,
  Layers3,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

function AboutUs() {
  return (
    <div className="cf-about">
      <Header />

      <main>
        <section className="cf-about-hero">
          <div className="cf-about-hero-content">
            <span className="cf-about-tag">
              <Zap size={15} /> ABOUT CLOUDFORGE AI
            </span>

            <h1>
              Simplifying the way
              <span> work gets done.</span>
            </h1>

            <p>
              CloudForge AI is a cloud-based workflow automation platform
              designed to help users build, execute, and monitor automated
              processes from one place.
            </p>

            <Link to="/register" className="cf-about-cta">
              Get Started <ArrowRight size={17} />
            </Link>
          </div>

          <div className="cf-about-visual">
            <div className="cf-about-visual-card">
              <div className="cf-visual-top">
                <span className="cf-visual-dot"></span>
                <span className="cf-visual-dot"></span>
                <span className="cf-visual-dot"></span>
                <span>Workflow Overview</span>
              </div>

              <div className="cf-visual-flow">
                <div className="cf-visual-node">
                  <Zap size={22} />
                  <div>
                    <strong>Trigger</strong>
                    <small>Start workflow</small>
                  </div>
                </div>

                <div className="cf-visual-line"></div>

                <div className="cf-visual-node">
                  <Code2 size={22} />
                  <div>
                    <strong>Action</strong>
                    <small>Process request</small>
                  </div>
                </div>

                <div className="cf-visual-line"></div>

                <div className="cf-visual-node success">
                  <ShieldCheck size={22} />
                  <div>
                    <strong>Completed</strong>
                    <small>Execution successful</small>
                  </div>
                </div>
              </div>

              <div className="cf-visual-status">
                <span></span> Workflow automation made simple
              </div>
            </div>
          </div>
        </section>

        <section className="cf-about-intro">
          <span className="cf-section-label">WHO WE ARE</span>
          <h2>One platform. Smarter workflows.</h2>
          <p>
            Managing repetitive tasks and tracking workflow execution can
            become complicated. CloudForge AI brings workflow creation,
            execution monitoring, and automation management together in
            a single platform.
          </p>
        </section>

        <section className="cf-about-features">
          <div className="cf-section-heading">
            <span className="cf-section-label">WHAT WE OFFER</span>
            <h2>Built for smarter automation</h2>
            <p>Tools that help you manage your workflows efficiently.</p>
          </div>

          <div className="cf-feature-grid">
            <article className="cf-feature-card">
              <div className="cf-feature-icon purple">
                <Workflow size={24} />
              </div>
              <h3>Workflow Management</h3>
              <p>
                Create, organize, update, and manage workflows through
                a centralized platform.
              </p>
            </article>

            <article className="cf-feature-card">
              <div className="cf-feature-icon blue">
                <Cloud size={24} />
              </div>
              <h3>Cloud-Based Platform</h3>
              <p>
                Access your workflow management platform through a
                cloud-hosted environment.
              </p>
            </article>

            <article className="cf-feature-card">
              <div className="cf-feature-icon green">
                <Activity size={24} />
              </div>
              <h3>Execution Monitoring</h3>
              <p>
                Track workflow executions and review their statuses
                and execution logs.
              </p>
            </article>

            <article className="cf-feature-card">
              <div className="cf-feature-icon orange">
                <Layers3 size={24} />
              </div>
              <h3>Automation Actions</h3>
              <p>
                Configure workflow steps and automate tasks using
                supported actions.
              </p>
            </article>
          </div>
        </section>

        <section className="cf-about-mission">
          <div>
            <span className="cf-section-label">OUR MISSION</span>
            <h2>Making workflow automation accessible.</h2>
            <p>
              Our mission is to make workflow automation easier to
              understand and manage by providing a practical platform
              for building and monitoring automated processes.
            </p>
          </div>

          <div className="cf-mission-icon">
            <Zap size={65} />
          </div>
        </section>

        <section className="cf-about-bottom">
          <h2>Ready to simplify your workflows?</h2>
          <p>Start building and managing your workflows with CloudForge AI.</p>
          <Link to="/register" className="cf-about-cta">
            Create Your Account <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <Footer />

      <style>{`
        .cf-about {
          font-family: inherit;
          color: #111827;
          background: #ffffff;
        }

        .cf-about-hero {
          max-width: 1200px;
          margin: auto;
          padding: 95px 28px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 65px;
        }

        .cf-about-tag,
        .cf-section-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #4f46e5;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .cf-about-hero h1 {
          max-width: 620px;
          margin: 22px 0;
          color: #111827;
          font-size: clamp(42px, 5vw, 62px);
          line-height: 1.1;
          letter-spacing: -2.5px;
        }

        .cf-about-hero h1 span {
          color: #4f46e5;
        }

        .cf-about-hero-content > p {
          max-width: 560px;
          color: #64748b;
          font-size: 16px;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        .cf-about-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 21px;
          border-radius: 9px;
          background: #4f46e5;
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: background 0.2s;
        }

        .cf-about-cta:hover {
          background: #4338ca;
        }

        .cf-about-visual {
          padding: 25px;
          border-radius: 22px;
          background: linear-gradient(135deg, #eef2ff, #f5f3ff);
        }

        .cf-about-visual-card {
          padding: 22px;
          border: 1px solid #e5e7eb;
          border-radius: 15px;
          background: white;
          box-shadow: 0 20px 50px rgba(79, 70, 229, 0.10);
        }

        .cf-visual-top {
          display: flex;
          align-items: center;
          gap: 6px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eef0f4;
          color: #64748b;
          font-size: 12px;
        }

        .cf-visual-top > span:last-child {
          margin-left: 8px;
          font-weight: 700;
        }

        .cf-visual-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #cbd5e1;
        }

        .cf-visual-flow {
          padding: 24px 5px;
        }

        .cf-visual-node {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 15px;
          border: 1px solid #e5e7eb;
          border-radius: 11px;
          color: #4f46e5;
        }

        .cf-visual-node div {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .cf-visual-node strong {
          color: #1e293b;
          font-size: 13px;
        }

        .cf-visual-node small {
          color: #94a3b8;
          font-size: 11px;
        }

        .cf-visual-node.success {
          color: #16a34a;
          background: #f0fdf4;
          border-color: #bbf7d0;
        }

        .cf-visual-line {
          height: 22px;
          width: 2px;
          margin-left: 28px;
          background: #c7d2fe;
        }

        .cf-visual-status {
          display: flex;
          align-items: center;
          gap: 9px;
          padding-top: 17px;
          border-top: 1px solid #eef0f4;
          color: #64748b;
          font-size: 11px;
        }

        .cf-visual-status span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
        }

        .cf-about-intro {
          padding: 85px 25px;
          text-align: center;
          background: #f8fafc;
        }

        .cf-about-intro h2,
        .cf-section-heading h2 {
          margin: 16px 0;
          color: #111827;
          font-size: 35px;
          letter-spacing: -1px;
        }

        .cf-about-intro p {
          max-width: 760px;
          margin: auto;
          color: #64748b;
          font-size: 15px;
          line-height: 1.9;
        }

        .cf-about-features {
          max-width: 1200px;
          margin: auto;
          padding: 90px 28px;
        }

        .cf-section-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .cf-section-heading p {
          color: #64748b;
          font-size: 14px;
        }

        .cf-feature-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .cf-feature-card {
          padding: 25px 22px;
          border: 1px solid #e8edf4;
          border-radius: 14px;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .cf-feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.07);
        }

        .cf-feature-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          margin-bottom: 20px;
        }

        .cf-feature-icon.purple {
          color: #4f46e5;
          background: #eef2ff;
        }

        .cf-feature-icon.blue {
          color: #0284c7;
          background: #e0f2fe;
        }

        .cf-feature-icon.green {
          color: #16a34a;
          background: #dcfce7;
        }

        .cf-feature-icon.orange {
          color: #ea580c;
          background: #ffedd5;
        }

        .cf-feature-card h3 {
          margin: 0 0 11px;
          color: #1e293b;
          font-size: 16px;
        }

        .cf-feature-card p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.8;
        }

        .cf-about-mission {
          padding: 65px max(28px, calc((100% - 1100px) / 2));
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          background: #f8fafc;
        }

        .cf-about-mission h2 {
          max-width: 550px;
          margin: 15px 0;
          font-size: 34px;
          letter-spacing: -1px;
        }

        .cf-about-mission p {
          max-width: 650px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.9;
        }

        .cf-mission-icon {
          width: 130px;
          height: 130px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 30px;
          color: #4f46e5;
          background: #e0e7ff;
        }

        .cf-about-bottom {
          padding: 80px 25px;
          text-align: center;
        }

        .cf-about-bottom h2 {
          margin: 0 0 12px;
          font-size: 34px;
          letter-spacing: -1px;
        }

        .cf-about-bottom p {
          margin: 0 0 25px;
          color: #64748b;
          font-size: 14px;
        }

        @media (max-width: 900px) {
          .cf-about-hero {
            grid-template-columns: 1fr;
            gap: 40px;
            padding: 65px 25px;
          }

          .cf-feature-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 550px) {
          .cf-about-hero h1 {
            font-size: 42px;
          }

          .cf-feature-grid {
            grid-template-columns: 1fr;
          }

          .cf-about-mission {
            flex-direction: column;
            align-items: flex-start;
            padding: 50px 25px;
          }

          .cf-about-intro h2,
          .cf-section-heading h2,
          .cf-about-mission h2,
          .cf-about-bottom h2 {
            font-size: 27px;
          }
        }
      `}</style>
    </div>
  );
}

export default AboutUs;
