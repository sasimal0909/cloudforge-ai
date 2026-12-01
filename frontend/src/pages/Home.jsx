
import { useNavigate } from "react-router-dom";
import {
  Workflow,
  BrainCircuit,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Play,
  Sparkles,
  Activity,
  Clock3,
  GitBranch,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

const HERO_BADGES = [
  "AI-powered",
  "Easy to manage",
  "Secure access",
];

const FEATURES = [
  {
    icon: Workflow,
    title: "Smart Workflows",
    description:
      "Build powerful automated workflows without complicated manual processes.",
  },
  {
    icon: BrainCircuit,
    title: "AI Intelligence",
    description:
      "Use AI-powered assistance to create smarter and more efficient workflows.",
  },
  {
    icon: Activity,
    title: "Real-time Analytics",
    description:
      "Monitor workflow activity and understand performance through analytics.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Platform",
    description:
      "Keep your workflow data protected with secure authentication.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Create",
    description:
      "Create your first workflow in a few simple steps.",
  },
  {
    number: "02",
    title: "Automate",
    description:
      "Configure your workflow and automate repetitive tasks.",
  },
  {
    number: "03",
    title: "Monitor",
    description:
      "Track your workflow activity from one dashboard.",
  },
];

/* ------------------------------------------------------------------ */
/* Styles                                                             */
/* ------------------------------------------------------------------ */

const CSS = `
html {
  scroll-behavior: smooth;
}

body {
  display: block !important;
  margin: 0 !important;
  padding: 0 !important;
  place-items: normal !important;
}

#root {
  max-width: none !important;
  width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  text-align: left !important;
}

.cf {
  --violet: #7c3aed;
  --violet-d: #6d28d9;
  --violet-l: #ede9fe;
  --slate: #64748b;
  --line: #e2e8f0;

  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
  color: #0f172a;
  background: #fff;
  line-height: 1.5;
  text-align: left;
  overflow-x: hidden;
  min-height: 100vh;
  width: 100%;
}

.cf *,
.cf *::before,
.cf *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.cf a {
  text-decoration: none;
  color: inherit;
}

.cf button {
  font: inherit;
  cursor: pointer;
  border: 0;
  background: none;
  color: inherit;
}

.cf svg {
  flex-shrink: 0;
}

.cf .wrap {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Buttons */

.cf .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 15px;
  transition: transform .2s, background .2s;
}

.cf .btn:hover {
  transform: translateY(-2px);
}

.cf .btn-lg {
  padding: 15px 28px;
  font-size: 16px;
}

.cf .btn-primary {
  background: var(--violet);
  color: #fff;
  box-shadow: 0 8px 20px rgba(124,58,237,.3);
}

.cf .btn-primary:hover {
  background: var(--violet-d);
}

.cf .btn-white {
  background: #fff;
  color: var(--violet-d);
  box-shadow: 0 12px 28px rgba(0,0,0,.25);
}

.cf .btn-white:hover {
  background: #f5f3ff;
}

.cf .btn-ghost {
  border: 1px solid rgba(255,255,255,.35);
  color: #fff;
}

.cf .btn-ghost:hover {
  background: rgba(255,255,255,.1);
}

.cf .accent {
  color: var(--violet);
}

/* Hero */

.cf .hero {
  position: relative;
  overflow: hidden;
  padding: 150px 0 120px;
  color: #fff;
  background: linear-gradient(
    135deg,
    #020617 0%,
    #20104b 50%,
    #4c1d95 100%
  );
}

.cf .glow {
  position: absolute;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  filter: blur(90px);
}

.cf .glow-a {
  left: -120px;
  top: 80px;
  background: rgba(139,92,246,.25);
}

.cf .glow-b {
  right: -80px;
  bottom: 0;
  background: rgba(59,130,246,.25);
}

.cf .hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}

.cf .pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 28px;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 14px;
  color: #ddd6fe;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(196,181,253,.3);
}

.cf h1 {
  font-size: clamp(44px,6vw,72px);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -.03em;
}

.cf .grad {
  background: linear-gradient(90deg,#c4b5fd,#93c5fd);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.cf .hero p.lead {
  margin-top: 28px;
  max-width: 520px;
  font-size: 18px;
  line-height: 1.8;
  color: #cbd5e1;
}

.cf .hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 36px;
}

.cf .badges {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 40px;
  font-size: 14px;
  color: #cbd5e1;
}

.cf .badges span {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cf .badges svg {
  color: #c4b5fd;
}

/* Dashboard Preview */

.cf .preview {
  position: relative;
}

.cf .preview-glow {
  position: absolute;
  inset: -20px;
  border-radius: 32px;
  background: rgba(139,92,246,.25);
  filter: blur(50px);
}

.cf .preview-frame {
  position: relative;
  padding: 12px;
  border-radius: 20px;
  background: rgba(255,255,255,.1);
  border: 1px solid rgba(255,255,255,.2);
  box-shadow: 0 30px 60px rgba(0,0,0,.35);
  backdrop-filter: blur(16px);
}

.cf .preview-card {
  padding: 28px;
  border-radius: 14px;
  background: #fff;
  color: #0f172a;
}

.cf .preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;
  border-bottom: 1px solid #f1f5f9;
}

.cf .preview-head small {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--violet);
}

.cf .preview-head h3 {
  margin-top: 4px;
  font-size: 20px;
}

.cf .icon-box {
  display: flex;
  padding: 12px;
  border-radius: 12px;
  background: var(--violet-l);
  color: var(--violet);
}

.cf .stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 24px;
}

.cf .stat {
  padding: 16px;
  border-radius: 12px;
}

.cf .stat p {
  margin-top: 16px;
  font-size: 14px;
  color: var(--slate);
}

.cf .stat h4 {
  margin-top: 4px;
  font-size: 32px;
  font-weight: 800;
}

.cf .tone-violet {
  background: #f5f3ff;
}

.cf .tone-violet svg {
  color: #7c3aed;
}

.cf .tone-blue {
  background: #eff6ff;
}

.cf .tone-blue svg {
  color: #2563eb;
}

.cf .tone-green {
  background: #f0fdf4;
}

.cf .tone-green svg {
  color: #16a34a;
}

.cf .activity {
  margin-top: 20px;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #f1f5f9;
}

.cf .activity-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.cf .activity-head span {
  font-size: 12px;
  color: #16a34a;
}

.cf .flow {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cf .flow-node {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
}

.cf .flow-arrow {
  color: #94a3b8;
}

.cf .status {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  padding: 16px;
  border-radius: 12px;
  background: #f8fafc;
}

.cf .status .icon-box {
  padding: 8px;
  background: #dcfce7;
  color: #16a34a;
  border-radius: 10px;
}

.cf .status b {
  display: block;
  font-size: 14px;
}

.cf .status small {
  font-size: 12px;
  color: var(--slate);
}

.cf .dot {
  margin-left: auto;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #22c55e;
}

.cf .float {
  position: absolute;
  left: -28px;
  bottom: -28px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 14px;
  background: #fff;
  color: #0f172a;
  box-shadow: 0 20px 40px rgba(0,0,0,.25);
}

.cf .float .icon-box {
  padding: 8px;
  background: #dcfce7;
  color: #16a34a;
  border-radius: 10px;
}

.cf .float b {
  display: block;
  font-size: 14px;
}

.cf .float small {
  font-size: 12px;
  color: var(--slate);
}

/* Sections */

.cf .section {
  padding: 96px 0;
}

.cf .bg-soft {
  background: #f8fafc;
}

.cf .head {
  max-width: 680px;
  margin: 0 auto 64px;
  text-align: center;
}

.cf .eyebrow {
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--violet);
}

.cf h2 {
  margin-top: 16px;
  font-size: clamp(32px,4.5vw,48px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -.02em;
}

.cf .head p {
  margin-top: 20px;
  line-height: 1.75;
  color: var(--slate);
}

/* Features */

.cf .feature-grid {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 24px;
}

.cf .feature {
  padding: 28px;
  border-radius: 18px;
  background: #fff;
  border: 1px solid var(--line);
  transition: transform .3s,box-shadow .3s,border-color .3s;
}

.cf .feature:hover {
  transform: translateY(-8px);
  border-color: #c4b5fd;
  box-shadow: 0 20px 40px rgba(124,58,237,.12);
}

.cf .feature .icon-box {
  display: inline-flex;
  padding: 16px;
  transition: background .3s,color .3s;
}

.cf .feature:hover .icon-box {
  background: var(--violet);
  color: #fff;
}

.cf .feature h3 {
  margin-top: 24px;
  font-size: 20px;
}

.cf .feature p {
  margin-top: 12px;
  line-height: 1.75;
  color: var(--slate);
}

.cf .feature .more {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  font-size: 14px;
  font-weight: 700;
  color: var(--violet);
}

/* Steps */

.cf .steps {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 32px;
}

.cf .step {
  position: relative;
  text-align: center;
}

.cf .step-num {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  margin: 0 auto;
  border-radius: 18px;
  font-size: 30px;
  font-weight: 800;
  background: var(--violet-l);
  color: var(--violet);
}

.cf .step h3 {
  margin-top: 24px;
  font-size: 24px;
}

.cf .step p {
  max-width: 280px;
  margin: 12px auto 0;
  line-height: 1.75;
  color: var(--slate);
}

.cf .step-arrow {
  position: absolute;
  top: 26px;
  right: -18px;
  color: #c4b5fd;
}

/* About */

.cf .about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.cf .about p {
  margin-top: 24px;
  line-height: 1.9;
  color: #475569;
}

.cf .about .btn {
  margin-top: 32px;
}

.cf .panel {
  padding: 48px;
  border-radius: 28px;
  color: #fff;
  background: linear-gradient(135deg,#6d28d9,#1d4ed8);
  box-shadow: 0 30px 60px rgba(76,29,149,.3);
}

.cf .panel h3 {
  margin-top: 32px;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.25;
}

.cf .panel p.panel-text {
  margin-top: 20px;
  line-height: 1.9;
  color: #ede9fe;
}

.cf .panel-foot {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid rgba(255,255,255,.2);
}

.cf .panel-foot .circle {
  display: flex;
  padding: 12px;
  border-radius: 50%;
  background: rgba(255,255,255,.2);
}

.cf .panel-foot small {
  display: block;
  font-size: 14px;
  color: #ddd6fe;
}

/* CTA */

.cf .cta-wrap {
  padding: 80px 24px;
}

.cf .cta {
  max-width: 1000px;
  margin: 0 auto;
  padding: 64px 32px;
  border-radius: 28px;
  text-align: center;
  color: #fff;
  background: linear-gradient(90deg,#6d28d9,#1d4ed8);
  box-shadow: 0 30px 60px rgba(76,29,149,.3);
}

.cf .cta h2 {
  margin-top: 20px;
}

.cf .cta p {
  max-width: 520px;
  margin: 20px auto 0;
  line-height: 1.75;
  color: #ede9fe;
}

.cf .cta .btn {
  margin-top: 32px;
}

/* Responsive */

@media (max-width:1000px) {
  .cf .hero-grid,
  .cf .about {
    grid-template-columns: 1fr;
  }

  .cf .feature-grid {
    grid-template-columns: repeat(2,1fr);
  }
}

@media (max-width:700px) {
  .cf .feature-grid,
  .cf .steps {
    grid-template-columns: 1fr;
  }

  .cf .step-arrow,
  .cf .float {
    display: none;
  }

  .cf .hero {
    padding: 90px 0 80px;
  }

  .cf .section {
    padding: 72px 0;
  }

  .cf .panel {
    padding: 32px;
  }

  .cf .hero p.lead {
    font-size: 16px;
  }

  .cf .badges {
    gap: 14px;
  }

  .cf .preview-card {
    padding: 18px;
  }

  .cf .flow {
    gap: 4px;
  }

  .cf .flow-node {
    padding: 9px 4px;
    font-size: 10px;
  }

  .cf .cta {
    padding: 45px 22px;
  }
}
`;

/* ------------------------------------------------------------------ */
/* Reusable Components                                                 */
/* ------------------------------------------------------------------ */

const Arrow = ({ size = 17 }) => <ArrowRight size={size} />;

function SectionHeader({ eyebrow, description, children }) {
  return (
    <div className="head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
      <p>{description}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dashboard Preview                                                   */
/* ------------------------------------------------------------------ */

function DashboardPreview() {
  return (
    <div className="preview">
      <div className="preview-glow" />

      <div className="preview-frame">
        <div className="preview-card">

          <div className="preview-head">
            <div>
              <small>CloudForge AI</small>
              <h3>Workspace Overview</h3>
            </div>

            <div className="icon-box">
              <Workflow size={25} />
            </div>
          </div>

          <div className="stats">
            <div className="stat tone-violet">
              <Workflow />
              <p>Workflows</p>
              <h4>12</h4>
            </div>

            <div className="stat tone-blue">
              <Activity />
              <p>Executions</p>
              <h4>248</h4>
            </div>
          </div>

          <div className="activity">
            <div className="activity-head">
              <b>Workflow Activity</b>
              <span>● Active</span>
            </div>

            <div className="flow">
              <div className="flow-node tone-violet">
                <GitBranch size={22} />
                Trigger
              </div>

              <ArrowRight className="flow-arrow" size={17} />

              <div className="flow-node tone-blue">
                <BrainCircuit size={22} />
                AI Process
              </div>

              <ArrowRight className="flow-arrow" size={17} />

              <div className="flow-node tone-green">
                <CheckCircle2 size={22} />
                Action
              </div>
            </div>
          </div>

          <div className="status">
            <div className="icon-box">
              <Clock3 size={20} />
            </div>

            <div>
              <b>Automation running</b>
              <small>Your workspace is ready</small>
            </div>

            <span className="dot" />
          </div>

        </div>
      </div>

      <div className="float">
        <div className="icon-box">
          <CheckCircle2 size={23} />
        </div>

        <div>
          <b>Workflow completed</b>
          <small>Automation successful</small>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero({ go }) {
  return (
    <section id="home" className="hero">

      <div className="glow glow-a" />
      <div className="glow glow-b" />

      <div className="wrap hero-grid">

        <div>
          <div className="pill">
            <Sparkles size={16} />
            Intelligent Workflow Automation
          </div>

          <h1>
            Automate
            <br />
            Smarter.
            <br />
            <span className="grad">Work Faster.</span>
          </h1>

          <p className="lead">
            Transform the way you work with CloudForge AI. Create intelligent
            workflows, simplify repetitive tasks and bring your ideas to life
            with AI-powered automation.
          </p>

          <div className="hero-actions">
            <button
              className="btn btn-lg btn-white"
              onClick={() => go("/register")}
            >
              Start Building <Arrow size={18} />
            </button>

            <a
              href="#how-it-works"
              className="btn btn-lg btn-ghost"
            >
              <Play size={17} />
              Explore Platform
            </a>
          </div>

          <div className="badges">
            {HERO_BADGES.map((badge) => (
              <span key={badge}>
                <CheckCircle2 size={17} />
                {badge}
              </span>
            ))}
          </div>
        </div>

        <DashboardPreview />

      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Features                                                           */
/* ------------------------------------------------------------------ */

function Features() {
  return (
    <section id="features" className="section bg-soft">
      <div className="wrap">

        <SectionHeader
          eyebrow="Powerful Features"
          description="A smarter workspace designed to simplify your tasks and improve the way you manage everyday processes."
        >
          Everything you need to{" "}
          <span className="accent">automate</span>
        </SectionHeader>

        <div className="feature-grid">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="feature">

              <div className="icon-box">
                <Icon size={27} />
              </div>

              <h3>{title}</h3>

              <p>{description}</p>

              <div className="more">
                Explore feature <ArrowRight size={16} />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How It Works                                                       */
/* ------------------------------------------------------------------ */

function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="wrap">

        <SectionHeader
          eyebrow="Simple Process"
          description="Get started with intelligent automation through three simple steps."
        >
          How CloudForge AI works
        </SectionHeader>

        <div className="steps">
          {STEPS.map((step, index) => (
            <div key={step.number} className="step">

              <div className="step-num">
                {step.number}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              {index !== STEPS.length - 1 && (
                <ArrowRight className="step-arrow" size={28} />
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About Section                                                      */
/* ------------------------------------------------------------------ */

function About({ go }) {
  return (
    <section id="about" className="section bg-soft">
      <div className="wrap about">

        <div>
          <span className="eyebrow">
            About CloudForge AI
          </span>

          <h2>
            Make your workflow{" "}
            <span className="accent">work for you.</span>
          </h2>

          <p>
            CloudForge AI is an intelligent workflow automation platform
            designed to help users manage, organize and automate repetitive
            digital tasks. Our goal is to bring automation and AI assistance
            together in one accessible workspace.
          </p>

          <button
            className="btn btn-lg btn-primary"
            onClick={() => go("/about")}
          >
            Learn More About Us <Arrow size={18} />
          </button>
        </div>

        <div className="panel">

          <Sparkles size={40} />

          <h3>
            Think smarter.
            <br />
            Build better.
          </h3>

          <p className="panel-text">
            Turn repetitive processes into structured, manageable workflows
            and explore the possibilities of AI-assisted automation.
          </p>

          <div className="panel-foot">
            <span className="circle">
              <Workflow size={23} />
            </span>

            <div>
              <b>CloudForge AI</b>
              <small>Intelligent automation workspace</small>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Call To Action                                                     */
/* ------------------------------------------------------------------ */

function CallToAction({ go }) {
  return (
    <section className="cta-wrap">
      <div className="cta">

        <Sparkles size={36} />

        <h2>
          Ready to build something smarter?
        </h2>

        <p>
          Start your automation journey with CloudForge AI and discover a
          smarter way to work.
        </p>

        <button
          className="btn btn-lg btn-white"
          onClick={() => go("/register")}
        >
          Get Started for Free <Arrow size={18} />
        </button>

      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Home Page                                                          */
/* ------------------------------------------------------------------ */

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <div className="cf">
        <style>{CSS}</style>

        <Hero go={navigate} />

        <Features />

        <HowItWorks />

        <About go={navigate} />

        <CallToAction go={navigate} />
      </div>

      <Footer />
    </>
  );
}

export default Home;
