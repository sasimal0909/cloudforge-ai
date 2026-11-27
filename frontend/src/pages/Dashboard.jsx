
import { useEffect, useState } from "react";
import {
  Zap, LayoutDashboard, Workflow, Activity, CheckCircle2, Clock3, Plus,
  ArrowUpRight, ArrowRight, Search, Bell, Settings, Sparkles,
  CircleUserRound, Play, Terminal, CalendarDays, XCircle, Menu, X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const CSS = `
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

.cfd {
  --violet: #7c3aed;
  --violet-d: #6d28d9;
  --slate: #64748b;
  --line: #e2e8f0;
  min-height: 100vh;
  width: 100%;
  background: #f8fafc;
  color: #0f172a;
  line-height: 1.5;
  text-align: left;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Inter, sans-serif;
}

.cfd *, .cfd *::before, .cfd *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.cfd button {
  font: inherit;
  cursor: pointer;
  border: 0;
  background: none;
  color: inherit;
}

.cfd svg {
  flex-shrink: 0;
}

/* Tones */
.cfd .tone-violet { background: #ede9fe; color: #7c3aed; }
.cfd .tone-blue { background: #dbeafe; color: #2563eb; }
.cfd .tone-emerald { background: #d1fae5; color: #059669; }
.cfd .tone-orange { background: #ffedd5; color: #ea580c; }

/* Mobile menu controls */
.cfd .mobile-menu-btn {
  display: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 11px;
  color: #6d28d9;
  background: #f5f3ff;
  transition: background .2s ease;
}

.cfd .mobile-menu-btn:hover {
  background: #ede9fe;
}

.cfd .mobile-close-btn {
  display: none;
}

/* Sidebar */
.cfd .side {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  display: none;
  flex-direction: column;
  width: 256px;
  height: 100vh;
  height: 100dvh;
  background: #fff;
  border-right: 1px solid var(--line);
  box-shadow: 4px 0 24px rgba(15,23,42,.025);
}

.cfd .side-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 80px;
  min-height: 80px;
  padding: 0 28px;
  border-bottom: 1px solid #f1f5f9;
}

.cfd .logo-icon {
  display: flex;
  padding: 10px;
  border-radius: 14px;
  color: #fff;
  background: var(--violet);
  box-shadow: 0 8px 22px rgba(124,58,237,.25);
}

.cfd .logo-text {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -.02em;
}

.cfd .accent { color: var(--violet); }

.cfd .side-body {
  flex: 1;
  padding: 28px 16px;
  overflow-y: auto;
}

.cfd .side-label {
  margin-bottom: 16px;
  padding: 0 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #94a3b8;
}

.cfd .nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin-bottom: 8px;
  padding: 14px 16px;
  border-radius: 12px;
  font-size: 14px;
  text-align: left;
  transition: all .2s ease;
}

.cfd .nav-active {
  font-weight: 700;
  color: #6d28d9;
  background: #f5f3ff;
  box-shadow: inset 3px 0 0 #7c3aed;
}

.cfd .nav-link {
  font-weight: 500;
  color: var(--slate);
}

.cfd .nav-link:hover {
  background: #f1f5f9;
  color: var(--violet);
  transform: translateX(3px);
}

.cfd .nav-soon { color: #94a3b8; }
.cfd .nav-item .push { margin-left: auto; }

.cfd .soon {
  margin-left: auto;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
  background: #f1f5f9;
}

.cfd .divider {
  margin: 28px 0;
  border-top: 1px solid #f1f5f9;
}

.cfd .promo {
  margin: 16px;
  padding: 20px;
  border-radius: 16px;
  color: #fff;
  background: linear-gradient(135deg,#6d28d9,#1d4ed8);
}

.cfd .promo h3 {
  margin-top: 16px;
  font-weight: 700;
}

.cfd .promo p {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.7;
  color: #ede9fe;
}

.cfd .promo button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  margin-top: 16px;
  padding: 10px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  color: #6d28d9;
  background: #fff;
}

/* Main */
.cfd .main-area { min-height: 100vh; }

.cfd .top {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 80px;
  padding: 0 20px;
  background: rgba(255,255,255,.9);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
  box-shadow: 0 2px 12px rgba(15,23,42,.025);
}

.cfd .top-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.cfd .crumb {
  font-size: 14px;
  color: #94a3b8;
}

.cfd .top h2 {
  font-size: 18px;
  font-weight: 700;
}

.cfd .top-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cfd .search {
  display: none;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  background: #f1f5f9;
  font-size: 14px;
  color: #94a3b8;
}

.cfd .search kbd {
  margin-left: 16px;
  padding: 3px 8px;
  border-radius: 5px;
  border: 1px solid var(--line);
  background: #fff;
  font: inherit;
  font-size: 12px;
}

.cfd .bell {
  position: relative;
  display: flex;
  padding: 10px;
  border-radius: 12px;
  color: var(--slate);
}

.cfd .bell:hover { background: #f1f5f9; }

.cfd .bell i {
  position: absolute;
  right: 8px;
  top: 8px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--violet);
}

.cfd .user {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-left: 16px;
  border-left: 1px solid var(--line);
}

.cfd .user-text {
  display: none;
  text-align: right;
}

.cfd .user-text b {
  display: block;
  font-size: 14px;
  color: #1e293b;
}

.cfd .user-text small {
  font-size: 12px;
  color: #94a3b8;
}

.cfd .avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  color: #6d28d9;
  background: #ede9fe;
  border: 1px solid #ddd6fe;
}

.cfd .content { padding: 20px; }

/* Welcome */
.cfd .welcome {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 8px 0;
}

.cfd .eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--violet);
}

.cfd h1 {
  margin-top: 12px;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.045em;
}

.cfd .welcome p {
  margin-top: 8px;
  color: var(--slate);
  font-size: 15px;
  line-height: 1.7;
}

.cfd .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 20px;
  border-radius: 12px;
  font-weight: 700;
  transition: all .22s ease;
}

.cfd .btn:hover { transform: translateY(-2px); }

.cfd .btn-primary {
  color: #fff;
  background: var(--violet);
  box-shadow: 0 8px 22px rgba(124,58,237,.22);
}

.cfd .btn-primary:hover {
  background: var(--violet-d);
  box-shadow: 0 12px 26px rgba(124,58,237,.3);
}

.cfd .btn-white {
  color: #6d28d9;
  background: #fff;
}

.cfd .btn:active { transform: scale(.98); }

/* Alerts */
.cfd .alert {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
  padding: 16px;
  border-radius: 12px;
}

.cfd .alert-error {
  color: #b91c1c;
  background: #fef2f2;
}

/* Stats */
.cfd .block { margin-top: 40px; }

.cfd .block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 22px;
}

.cfd .block-head h2 {
  font-size: 18px;
  font-weight: 700;
}

.cfd .block-head span {
  padding: 6px 10px;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  background: #fff;
  font-size: 12px;
  font-weight: 500;
  color: #94a3b8;
}

.cfd .stats {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

.cfd .stat {
  position: relative;
  overflow: hidden;
  min-height: 225px;
  padding: 26px;
  border-radius: 18px;
  background: #fff;
  border: 1px solid var(--line);
  box-shadow: 0 2px 8px rgba(15,23,42,.025);
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}

.cfd .stat::after {
  content: "";
  position: absolute;
  right: -35px;
  bottom: -55px;
  width: 125px;
  height: 125px;
  border-radius: 50%;
  background: rgba(124,58,237,.035);
  pointer-events: none;
}

.cfd .stat:hover {
  transform: translateY(-5px);
  border-color: #c4b5fd;
  box-shadow: 0 16px 32px rgba(15,23,42,.075);
}

.cfd .stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cfd .stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  padding: 12px;
  border-radius: 14px;
}

.cfd .stat-top svg.arrow { color: #cbd5e1; }
.cfd .stat.click { cursor: pointer; }

.cfd .stat p.name {
  margin-top: 25px;
  font-size: 14px;
  font-weight: 500;
  color: var(--slate);
}

.cfd .stat h3 {
  margin-top: 8px;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.04em;
}

.cfd .stat p.trend {
  margin-top: 10px;
  font-size: 12px;
  color: #94a3b8;
}

/* Panels */
.cfd .panel {
  margin-top: 28px;
  padding: 24px;
  border-radius: 18px;
  background: #fff;
  border: 1px solid var(--line);
  box-shadow: 0 3px 12px rgba(15,23,42,.025);
  transition: box-shadow .2s ease;
}

.cfd .panel:hover {
  box-shadow: 0 8px 24px rgba(15,23,42,.045);
}

.cfd .panel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid #f1f5f9;
}

.cfd .panel-head h2 {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -.025em;
}

.cfd .panel-head p {
  margin-top: 4px;
  font-size: 13px;
  color: var(--slate);
}

.cfd .link-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 700;
  color: var(--violet);
  transition: all .2s ease;
}

.cfd .link-btn:hover {
  background: #f5f3ff;
  transform: translateX(2px);
}

.cfd .center {
  padding: 56px 0;
  text-align: center;
}

.cfd .muted { color: #94a3b8; }

.cfd .empty { padding: 64px 16px; }

.cfd .empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  margin: 0 auto;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(124,58,237,.08);
}

.cfd .empty h3 {
  margin-top: 20px;
  font-size: 17px;
  font-weight: 700;
  color: #1e293b;
}

.cfd .empty p {
  margin-top: 8px;
  font-size: 14px;
  color: var(--slate);
}

.cfd .empty .btn {
  margin-top: 20px;
  padding: 12px 20px;
  font-size: 14px;
  border-radius: 10px;
}

/* Workflow table */
.cfd .table-wrap {
  margin-top: 28px;
  overflow-x: auto;
}

.cfd table {
  width: 100%;
  min-width: 550px;
  border-collapse: collapse;
  border-spacing: 0;
  text-align: left;
}

.cfd th {
  padding: 16px 12px 16px 0;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #94a3b8;
  border-bottom: 1px solid #f1f5f9;
}

.cfd th.r, .cfd td.r { text-align: right; }

.cfd td {
  padding: 18px 12px 18px 0;
  border-bottom: 1px solid #f8fafc;
}

.cfd tr:last-child td { border-bottom: 0; }

.cfd tbody tr { transition: background .2s ease; }
.cfd tbody tr:hover { background: #faf9ff; }

.cfd .wf {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.cfd .wf-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  min-height: 40px;
  padding: 10px;
  border-radius: 11px;
}

.cfd .desc {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  color: var(--slate);
}

.cfd .badge {
  display: inline-flex;
  align-items: center;
  padding: 6px 11px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .02em;
}

.cfd .badge-on {
  color: #047857;
  background: #ecfdf5;
}

.cfd .badge-off {
  color: var(--slate);
  background: #f1f5f9;
}

.cfd .icon-btn {
  display: inline-flex;
  padding: 8px;
  border-radius: 10px;
  color: #94a3b8;
}

.cfd .icon-btn:hover {
  color: var(--violet);
  background: #f5f3ff;
}

/* Executions */
.cfd .ex-list {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
}

.cfd .ex-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  padding: 19px 12px;
  border-top: 1px solid #f1f5f9;
  border-radius: 12px;
  transition: background .2s ease;
}

.cfd .ex-row:hover { background: #faf9ff; }
.cfd .ex-row:first-child { border-top: 0; }

.cfd .ex-main {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 200px;
}

.cfd .ex-main b {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.cfd .ex-main small {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: #94a3b8;
}

.cfd .ex-date {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--slate);
}

.cfd .ex-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 100px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  border: 1px solid;
}

.cfd .st-success {
  color: #047857;
  background: #ecfdf5;
  border-color: #a7f3d0;
}

.cfd .st-failed {
  color: #b91c1c;
  background: #fef2f2;
  border-color: #fecaca;
}

.cfd .st-running {
  color: #1d4ed8;
  background: #eff6ff;
  border-color: #bfdbfe;
}

.cfd .st-other {
  color: #b45309;
  background: #fffbeb;
  border-color: #fde68a;
}

/* CTA + footer */
.cfd .cta {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 32px;
  padding: 28px;
  border-radius: 20px;
  color: #fff;
  background: linear-gradient(115deg,#6d28d9 0%,#4f46e5 55%,#2563eb 100%);
  box-shadow: 0 12px 28px rgba(79,70,229,.16);
}

.cfd .cta .eyebrow {
  font-size: 14px;
  color: #ddd6fe;
}

.cfd .cta h2 {
  margin-top: 12px;
  font-size: 24px;
  font-weight: 800;
}

.cfd .cta p {
  margin-top: 8px;
  font-size: 14px;
  color: #ede9fe;
}

.cfd .cta::after {
  content: "";
  position: absolute;
  right: -60px;
  top: -100px;
  width: 260px;
  height: 260px;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 50%;
  box-shadow: 0 0 0 30px rgba(255,255,255,.035),
              0 0 0 60px rgba(255,255,255,.025);
  pointer-events: none;
}

.cfd .cta > * {
  position: relative;
  z-index: 1;
}

.cfd .foot {
  margin-top: 40px;
  padding: 24px 0;
  border-top: 1px solid var(--line);
  text-align: center;
  font-size: 13px;
  color: #94a3b8;
}

/* Overlay */
.cfd .mobile-overlay {
  display: none;
}

/* Responsive */
@media (min-width: 640px) {
  .cfd .stats { grid-template-columns: repeat(2,1fr); }
  .cfd .user-text { display: block; }
}

@media (min-width: 768px) {
  .cfd .top { padding: 0 32px; }
  .cfd .content { padding: 32px; }
  .cfd h1 { font-size: 36px; }
  .cfd .search { display: flex; }
  .cfd .panel { padding: 32px; }
  .cfd .cta { padding: 36px; }
}

@media (min-width: 1024px) {
  .cfd .side { display: flex; }
  .cfd .main-area { margin-left: 256px; }
  .cfd .mobile-menu-btn { display: none !important; }
}

/* Mobile sidebar */
@media (max-width: 1023px) {
  .cfd .mobile-menu-btn {
    display: flex;
  }

  .cfd .side.mobile-open {
    display: flex !important;
    width: 280px;
    max-width: 85vw;
    height: 100vh;
    height: 100dvh;
    overflow-y: auto;
    box-shadow: 10px 0 30px rgba(15,23,42,.15);
    animation: cfdSlideIn .22s ease-out;
  }

  .cfd .mobile-close-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    margin: 10px 12px 0 auto;
    flex-shrink: 0;
    border-radius: 10px;
    color: #6d28d9;
    background: #f5f3ff;
  }

  .cfd .mobile-overlay.show {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(15,23,42,.48);
  }

  .cfd .top {
    padding-left: 16px;
    padding-right: 16px;
  }

  .cfd .top-right { gap: 6px; }
  .cfd .user { padding-left: 8px; }
}

@keyframes cfdSlideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

@media (max-width: 639px) {
  .cfd {
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
  }

  .cfd .main-area,
  .cfd .content {
    width: 100%;
    min-width: 0;
    max-width: 100%;
  }

  .cfd .content { padding: 20px 16px; }

  .cfd h1 { font-size: 27px; }

  .cfd .welcome {
    align-items: flex-start;
    width: 100%;
    min-width: 0;
  }

  .cfd .welcome > div {
    min-width: 0;
    max-width: 100%;
  }

  .cfd .welcome .btn {
    width: 100%;
    max-width: 100%;
    justify-content: center;
    white-space: normal;
  }

  .cfd .stats,
  .cfd .stat,
  .cfd .panel {
    min-width: 0;
    max-width: 100%;
  }

  .cfd .stat {
    min-height: 195px;
    padding: 21px;
  }

  .cfd .panel { padding: 20px; }

  .cfd .cta { padding: 24px; }

  .cfd .block-head {
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .cfd .ex-main { min-width: 0; }
}

.cfd button:focus-visible,
.cfd .stat:focus-visible {
  outline: 3px solid rgba(124,58,237,.35);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .cfd *,
  .cfd *::before,
  .cfd *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
`;

function SoonItem({ icon: Icon, label }) {
  return (
    <div className="nav-item nav-soon">
      <Icon size={19} />
      {label}
      <span className="soon">Soon</span>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workflows, setWorkflows] = useState([]);
  const [executions, setExecutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("cloudforge_user") || "{}"
  );

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const goWorkflows = () => {
    closeMobileMenu();
    navigate("/workflows");
  };

  const goExecutions = () => {
    closeMobileMenu();
    navigate("/executions");
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const results = await Promise.allSettled([
          api.get("/workflows"),
          api.get("/executions"),
        ]);

        const errors = [];

        if (results[0].status === "fulfilled") {
          const data = results[0].value.data;
          setWorkflows(Array.isArray(data) ? data : []);

          if (!Array.isArray(data)) {
            errors.push("Invalid workflows response.");
          }
        } else {
          setWorkflows([]);
          errors.push("Unable to load workflows.");
        }

        if (results[1].status === "fulfilled") {
          const data = results[1].value.data;
          setExecutions(Array.isArray(data) ? data : []);

          if (!Array.isArray(data)) {
            errors.push("Invalid executions response.");
          }
        } else {
          setExecutions([]);
          errors.push("Unable to load executions.");
        }

        if (errors.length > 0) {
          setError(errors.join(" "));
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const activeCount = workflows.filter(
    (w) => w.status?.toUpperCase() === "ACTIVE"
  ).length;

  const successfulCount = executions.filter(
    (e) => e.status?.toUpperCase() === "SUCCESS"
  ).length;

  const failedCount = executions.filter(
    (e) => e.status?.toUpperCase() === "FAILED"
  ).length;

  const runningCount = executions.filter(
    (e) => e.status?.toUpperCase() === "RUNNING"
  ).length;

  const stats = [
    {
      title: "Total Workflows",
      value: workflows.length,
      icon: Workflow,
      tone: "tone-violet",
      trend: "All created workflows",
      path: "/workflows",
    },
    {
      title: "Active Workflows",
      value: activeCount,
      icon: Zap,
      tone: "tone-blue",
      trend: "Currently active workflows",
      path: "/workflows",
    },
    {
      title: "Total Executions",
      value: executions.length,
      icon: Activity,
      tone: "tone-orange",
      trend: "All workflow runs",
      path: "/executions",
    },
    {
      title: "Successful Runs",
      value: successfulCount,
      icon: CheckCircle2,
      tone: "tone-emerald",
      trend: "Completed successfully",
      path: "/executions",
    },
    {
      title: "Failed Runs",
      value: failedCount,
      icon: XCircle,
      tone: "tone-orange",
      trend: "Executions with errors",
      path: "/executions",
    },
    {
      title: "Running Tasks",
      value: runningCount,
      icon: Clock3,
      tone: "tone-blue",
      trend: "Currently executing",
      path: "/executions",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status?.toUpperCase()) {
      case "SUCCESS":
        return "st-success";
      case "FAILED":
        return "st-failed";
      case "RUNNING":
        return "st-running";
      default:
        return "st-other";
    }
  };

  const formatDate = (date) =>
    date ? new Date(date).toLocaleString() : "Not available";

  return (
    <div className="cfd">
      <style>{CSS}</style>

      {/* Sidebar overlay */}
      <div
        className={`mobile-overlay ${mobileMenuOpen ? "show" : ""}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside className={`side ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="side-logo">
          <div className="logo-icon">
            <Zap size={23} fill="currentColor" />
          </div>

          <span className="logo-text">
            CloudForge<span className="accent"> AI</span>
          </span>
        </div>

        <button
          type="button"
          className="mobile-close-btn"
          onClick={closeMobileMenu}
          aria-label="Close navigation menu"
        >
          <X size={22} />
        </button>

        <div className="side-body">
          <p className="side-label">Workspace</p>

          <button
            className="nav-item nav-active"
            onClick={closeMobileMenu}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            onClick={goWorkflows}
            className="nav-item nav-link"
          >
            <Workflow size={19} />
            My Workflows
            <ArrowUpRight size={15} className="push" />
          </button>

          <button
            onClick={goExecutions}
            className="nav-item nav-link"
          >
            <Activity size={19} />
            Executions
            <ArrowUpRight size={15} className="push" />
          </button>

          <div className="divider" />

          <p className="side-label">Platform</p>

          <SoonItem icon={Sparkles} label="AI Assistant" />
          <SoonItem icon={Settings} label="Settings" />
        </div>

        <div className="promo">
          <Sparkles size={24} />
          <h3>Build smarter with AI</h3>
          <p>Discover intelligent workflow automation.</p>

          <button onClick={goWorkflows}>
            Explore Workflows
            <ArrowRight size={16} />
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="main-area">
        <header className="top">
          <div className="top-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="crumb">Workspace / Dashboard</p>
              <h2>Overview</h2>
            </div>
          </div>

          <div className="top-right">
            <div className="search">
              <Search size={17} />
              <span>Search...</span>
              <kbd>/</kbd>
            </div>

            <button
              aria-label="Notifications"
              className="bell"
              type="button"
            >
              <Bell size={20} />
              <i />
            </button>

            <div className="user">
              <div className="user-text">
                <b>{user.name || "User"}</b>
                <small>Workspace Member</small>
              </div>

              <div className="avatar">
                <CircleUserRound size={24} />
              </div>
            </div>
          </div>
        </header>

        <main className="content">
          {/* Welcome */}
          <section className="welcome">
            <div>
              <div className="eyebrow">
                <Sparkles size={16} />
                Your intelligent workspace
              </div>

              <h1>Welcome back, {user.name || "User"}!</h1>

              <p>
                Here's what's happening with your workflows today.
              </p>
            </div>

            <button
              onClick={goWorkflows}
              className="btn btn-primary"
            >
              <Plus size={19} />
              Create Workflow
            </button>
          </section>

          {/* Error */}
          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {/* Statistics */}
          <section className="block">
            <div className="block-head">
              <h2>Workspace Statistics</h2>
              <span>Live database data</span>
            </div>

            <div className="stats">
              {stats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="stat click"
                    onClick={() => navigate(item.path)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        navigate(item.path);
                      }
                    }}
                  >
                    <div className="stat-top">
                      <div className={`stat-icon ${item.tone}`}>
                        <Icon size={23} />
                      </div>

                      <ArrowUpRight size={19} className="arrow" />
                    </div>

                    <p className="name">{item.title}</p>

                    <h3>{loading ? "..." : item.value}</h3>

                    <p className="trend">{item.trend}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Recent Workflows */}
          <section className="panel">
            <div className="panel-head">
              <div>
                <h2>Recent Workflows</h2>
                <p>Manage your latest automation projects.</p>
              </div>

              <button
                onClick={goWorkflows}
                className="link-btn"
              >
                View All
                <ArrowRight size={17} />
              </button>
            </div>

            {loading ? (
              <p className="center muted">Loading workflows...</p>
            ) : workflows.length === 0 ? (
              <div className="center empty">
                <div className="empty-icon tone-violet">
                  <Workflow size={30} />
                </div>

                <h3>No workflows created yet</h3>
                <p>Start building your first automation workflow.</p>

                <button
                  onClick={goWorkflows}
                  className="btn btn-primary"
                >
                  Create Your First Workflow
                </button>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Workflow</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th className="r">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {workflows.slice(0, 5).map((workflow) => (
                      <tr key={workflow.id}>
                        <td>
                          <div className="wf">
                            <div className="wf-icon tone-violet">
                              <Workflow size={20} />
                            </div>

                            <span>{workflow.name}</span>
                          </div>
                        </td>

                        <td>
                          <div className="desc">
                            {workflow.description || "No description"}
                          </div>
                        </td>

                        <td>
                          <span
                            className={`badge ${
                              workflow.status === "ACTIVE"
                                ? "badge-on"
                                : "badge-off"
                            }`}
                          >
                            {workflow.status}
                          </span>
                        </td>

                        <td className="r">
                          <button
                            onClick={goWorkflows}
                            className="icon-btn"
                            aria-label="Open workflows"
                          >
                            <ArrowUpRight size={19} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Recent Executions */}
          <section className="panel">
            <div className="panel-head">
              <div>
                <h2>Recent Executions</h2>
                <p>Track the latest runs of your workflows.</p>
              </div>

              <button
                onClick={goExecutions}
                className="link-btn"
              >
                View All
                <ArrowRight size={17} />
              </button>
            </div>

            {loading ? (
              <p className="center muted">Loading executions...</p>
            ) : executions.length === 0 ? (
              <div className="center empty">
                <div className="empty-icon tone-blue">
                  <Terminal size={30} />
                </div>

                <h3>No executions yet</h3>
                <p>Run a workflow to see its execution history here.</p>

                <button
                  onClick={goWorkflows}
                  className="btn btn-primary"
                >
                  Explore Workflows
                </button>
              </div>
            ) : (
              <div className="ex-list">
                {executions.slice(0, 5).map((execution) => (
                  <div key={execution.id} className="ex-row">
                    <div className="ex-main">
                      <div className="wf-icon tone-violet">
                        <Workflow size={20} />
                      </div>

                      <div>
                        <b>
                          {execution.workflowName ||
                            execution.workflow?.name ||
                            "Unnamed workflow"}
                        </b>

                        <small>Execution #{execution.id}</small>
                      </div>
                    </div>

                    <div className="ex-date">
                      <CalendarDays size={15} />
                      {formatDate(
                        execution.createdAt || execution.startedAt
                      )}
                    </div>

                    <span
                      className={`ex-badge ${getStatusStyle(execution.status)}`}
                    >
                      {execution.status === "SUCCESS" && (
                        <CheckCircle2 size={13} />
                      )}

                      {execution.status === "FAILED" && (
                        <XCircle size={13} />
                      )}

                      {execution.status}
                    </span>

                    <button
                      onClick={goExecutions}
                      className="icon-btn"
                      aria-label="Open executions"
                    >
                      <ArrowUpRight size={19} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Bottom CTA */}
          <section className="cta">
            <div>
              <div className="eyebrow">
                <Sparkles size={17} />
                CloudForge AI
              </div>

              <h2>Ready to automate your next task?</h2>
              <p>Create a new workflow and explore automation.</p>
            </div>

            <button
              onClick={goWorkflows}
              className="btn btn-white"
            >
              <Play size={17} />
              Get Started
            </button>
          </section>

          <footer className="foot">
            © {new Date().getFullYear()} CloudForge AI. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
