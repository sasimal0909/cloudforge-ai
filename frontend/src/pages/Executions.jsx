
import { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
  Search,
  Eye,
  Terminal,
  Workflow,
  CalendarDays,
  ArrowLeft,
  LayoutDashboard,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const CSS = `
body{display:block!important;margin:0!important;padding:0!important;place-items:normal!important}
#root{max-width:none!important;width:100%!important;margin:0!important;padding:0!important;text-align:left!important}

.cfe{--violet:#7c3aed;--violet-d:#6d28d9;--slate:#64748b;--line:#e2e8f0;
  min-height:100vh;width:100%;background:#f5f7fb;color:#1e293b;line-height:1.5;text-align:left;
  font-family:system-ui,-apple-system,"Segoe UI",Roboto,Inter,sans-serif}
.cfe *,.cfe *::before,.cfe *::after{box-sizing:border-box;margin:0;padding:0}
.cfe button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.cfe svg{flex-shrink:0}
@keyframes cfe-spin{to{transform:rotate(360deg)}}
.cfe .spin{animation:cfe-spin 1s linear infinite}

.cfe .tone-violet{background:#f5f3ff;color:#7c3aed}
.cfe .tone-emerald{background:#ecfdf5;color:#059669}
.cfe .tone-red{background:#fef2f2;color:#dc2626}
.cfe .tone-blue{background:#eff6ff;color:#2563eb}

/* Sidebar */
.cfe .side{position:fixed;inset:0 auto 0 0;z-index:30;display:none;flex-direction:column;width:256px;height:100vh;height:100dvh;background:#fff;border-right:1px solid var(--line);box-shadow:4px 0 24px rgba(15,23,42,.025)}
.cfe .side-logo{display:flex;align-items:center;gap:12px;height:80px;min-height:80px;padding:0 28px;border-bottom:1px solid #f1f5f9}
.cfe .logo-icon{display:flex;padding:10px;border-radius:14px;color:#fff;background:var(--violet);box-shadow:0 8px 22px rgba(124,58,237,.25)}
.cfe .logo-text{font-size:20px;font-weight:800;letter-spacing:-.02em}
.cfe .accent{color:var(--violet)}
.cfe .side-body{flex:1;padding:28px 16px;overflow-y:auto}
.cfe .side-label{margin-bottom:16px;padding:0 12px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#94a3b8}
.cfe .nav{display:flex;flex-direction:column}
.cfe .nav-item{display:flex;align-items:center;gap:12px;width:100%;margin-bottom:8px;padding:14px 16px;border-radius:12px;font-size:14px;text-align:left}
.cfe .nav-link{font-weight:500;color:var(--slate);transition:background .2s,color .2s}
.cfe .nav-link:hover{background:#f1f5f9;color:var(--violet)}
.cfe .nav-active{font-weight:700;color:#6d28d9;background:#f5f3ff;box-shadow:inset 3px 0 0 #7c3aed}
.cfe .mobile-menu-btn{display:none;align-items:center;justify-content:center;width:42px;height:42px;flex-shrink:0;border-radius:11px;color:#6d28d9;background:#f5f3ff}
.cfe .mobile-close-btn{display:none}
.cfe .mobile-overlay{display:none}

/* Main */
.cfe .main{min-height:100vh}
.cfe .top{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;height:80px;padding:0 20px;background:rgba(255,255,255,.9);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
.cfe .top-left{display:flex;align-items:center;gap:12px}
.cfe .top-title small{display:block;font-size:14px;font-weight:500;color:#94a3b8}
.cfe .top-title h2{font-size:18px;font-weight:700;color:#0f172a}
.cfe .top-right{display:flex;align-items:center;gap:12px}
.cfe .back-btn{display:inline-flex;align-items:center;gap:8px;padding:9px 12px;border-radius:9px;color:var(--violet);font-size:14px;font-weight:700;white-space:nowrap}
.cfe .back-btn:hover{background:#f5f3ff}
.cfe .user{display:flex;align-items:center;gap:12px;padding-left:16px;border-left:1px solid var(--line)}
.cfe .user-text{display:none;text-align:right}
.cfe .user-text b{display:block;font-size:14px;color:#1e293b}
.cfe .user-text small{font-size:12px;color:#94a3b8}
.cfe .avatar{display:flex;align-items:center;justify-content:center;width:40px;height:40px;flex-shrink:0;border-radius:12px;color:#6d28d9;background:#ede9fe;border:1px solid #ddd6fe}
.cfe .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:12px;font-size:14px;font-weight:600;transition:background .2s,border-color .2s,color .2s}
.cfe .btn-primary{padding:10px 16px;color:#fff;background:var(--violet);box-shadow:0 8px 20px rgba(124,58,237,.3)}
.cfe .btn-primary:hover:not(:disabled){background:var(--violet-d)}
.cfe .btn:disabled{opacity:.5;cursor:not-allowed}
.cfe .btn-outline{padding:12px 16px;color:#334155;background:#fff;border:1px solid var(--line)}
.cfe .btn-outline:hover{color:#6d28d9;border-color:#c4b5fd}

.cfe .page{width:100%;max-width:1200px;margin:0 auto;padding:20px;display:flex;flex-direction:column;gap:32px}

/* Heading */
.cfe .heading{display:flex;flex-direction:column;justify-content:space-between;gap:16px}
.cfe .heading-actions{display:flex;flex-wrap:wrap;gap:10px}
.cfe .live{display:inline-flex;align-items:center;gap:8px;margin-bottom:8px;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:600;color:#6d28d9;background:#f5f3ff;border:1px solid #ede9fe}
.cfe .heading h1{font-size:30px;font-weight:700;letter-spacing:-.02em;color:#0f172a}
.cfe .heading p{margin-top:8px;font-size:14px;color:var(--slate)}

/* Stats */
.cfe .stats{display:grid;grid-template-columns:1fr;gap:20px}
.cfe .stat{padding:24px;border-radius:16px;background:#fff;border:1px solid var(--line);box-shadow:0 1px 2px rgba(15,23,42,.05);transition:transform .2s,box-shadow .2s}
.cfe .stat:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(15,23,42,.08)}
.cfe .stat-top{display:flex;align-items:center;justify-content:space-between}
.cfe .stat-top p{font-size:14px;font-weight:500;color:var(--slate)}
.cfe .stat-icon{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px}
.cfe .stat h3{margin-top:20px;font-size:30px;font-weight:700;letter-spacing:-.02em;color:#0f172a}
.cfe .stat small{display:block;margin-top:8px;font-size:12px;color:#94a3b8}

/* Table card */
.cfe .card{overflow:hidden;border-radius:16px;background:#fff;border:1px solid var(--line);box-shadow:0 1px 2px rgba(15,23,42,.05)}
.cfe .card-head{display:flex;flex-direction:column;justify-content:space-between;gap:16px;padding:24px;border-bottom:1px solid #f1f5f9}
.cfe .card-head h2{font-size:18px;font-weight:700;color:#0f172a}
.cfe .card-head p{margin-top:4px;font-size:14px;color:var(--slate)}
.cfe .search{position:relative;width:100%}
.cfe .search svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#94a3b8}
.cfe .search input{width:100%;padding:10px 16px 10px 40px;border-radius:12px;border:1px solid var(--line);background:#f8fafc;font:inherit;font-size:14px;outline:0;transition:border-color .2s,background .2s}
.cfe .search input:focus{border-color:#a78bfa;background:#fff}
.cfe .error{margin:24px;padding:16px;border-radius:12px;font-size:14px;color:#b91c1c;background:#fef2f2;border:1px solid #fecaca}

.cfe .state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 24px;text-align:center}
.cfe .state p.msg{margin-top:16px;font-size:14px;color:var(--slate)}
.cfe .state .spin{color:var(--violet)}
.cfe .empty-icon{display:flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:16px}
.cfe .state h3{margin-top:20px;font-size:18px;font-weight:700;color:#0f172a}
.cfe .state p.sub{max-width:360px;margin-top:8px;font-size:14px;color:var(--slate)}
.cfe .state .btn{margin-top:24px;padding:12px 20px}

.cfe .table-wrap{overflow-x:auto}
.cfe table{width:100%;min-width:750px;border-collapse:collapse;text-align:left}
.cfe thead{background:#f8fafc}
.cfe th{padding:16px 24px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--slate)}
.cfe td{padding:20px 24px;border-top:1px solid #f1f5f9}
.cfe tbody tr{transition:background .2s}
.cfe tbody tr:hover{background:#f8fafc}
.cfe .r{text-align:right}
.cfe .id{font-weight:600;color:#1e293b}
.cfe .wf{display:flex;align-items:center;gap:12px}
.cfe .wf-icon{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px}
.cfe .wf b{display:block;font-size:14px;font-weight:600;color:#1e293b}
.cfe .wf small{display:block;margin-top:4px;font-size:12px;color:#94a3b8}
.cfe .badge{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid}
.cfe .st-success{color:#047857;background:#ecfdf5;border-color:#a7f3d0}
.cfe .st-failed{color:#b91c1c;background:#fef2f2;border-color:#fecaca}
.cfe .st-running{color:#1d4ed8;background:#eff6ff;border-color:#bfdbfe}
.cfe .st-other{color:#b45309;background:#fffbeb;border-color:#fde68a}
.cfe .date{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--slate)}
.cfe .logs-btn{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;font-size:12px;font-weight:600;color:#475569;border:1px solid var(--line);transition:all .2s}
.cfe .logs-btn:hover{color:#6d28d9;background:#f5f3ff;border-color:#c4b5fd}
.cfe .card-foot{padding:16px 24px;border-top:1px solid #f1f5f9;font-size:12px;color:#94a3b8}

/* Modal */
.cfe .overlay{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,.5);backdrop-filter:blur(4px)}
.cfe .modal{width:100%;max-width:672px;max-height:92vh;overflow-y:auto;border-radius:16px;background:#fff;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.cfe .modal-head{display:flex;align-items:center;justify-content:space-between;padding:24px;border-bottom:1px solid #f1f5f9}
.cfe .modal-head small{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--violet)}
.cfe .modal-head h2{margin-top:4px;font-size:20px;font-weight:700;color:#0f172a}
.cfe .close{padding:8px 12px;border-radius:10px;font-size:14px;font-weight:600;color:var(--slate)}
.cfe .close:hover{background:#f1f5f9}
.cfe .modal-body{display:flex;flex-direction:column;gap:20px;padding:24px}
.cfe .info{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.cfe .info div{padding:16px;border-radius:12px;background:#f8fafc}
.cfe .info small{font-size:12px;color:#94a3b8}
.cfe .info p{margin-top:8px;font-size:14px;font-weight:700;color:#1e293b}
.cfe .info p.sm{font-size:12px;font-weight:600}
.cfe .logs-title{display:flex;align-items:center;gap:8px;margin-bottom:12px}
.cfe .logs-title svg{color:var(--violet)}
.cfe .logs-title h3{font-size:14px;font-weight:700;color:#0f172a}
.cfe pre{max-height:288px;overflow:auto;white-space:pre-wrap;padding:20px;border-radius:12px;background:#020617;color:#6ee7b7;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.8}
.cfe .err-box{padding:16px;border-radius:12px;background:#fef2f2;border:1px solid #fecaca}
.cfe .err-box b{font-size:12px;color:#b91c1c}
.cfe .err-box p{margin-top:8px;font-size:14px;color:#dc2626}

/* Responsive */
@media (min-width:640px){
  .cfe .top{padding:0 32px}
  .cfe .page{padding:32px}
  .cfe .stats{grid-template-columns:repeat(2,1fr)}
  .cfe .card-head{flex-direction:row;align-items:center}
  .cfe .search{max-width:320px}
  .cfe .user-text{display:block}
}
@media (min-width:768px){
  .cfe .heading{flex-direction:row;align-items:center}
}
@media (min-width:1024px){
  .cfe .side{display:flex}
  .cfe .main{margin-left:256px}
  .cfe .mobile-menu-btn,.cfe .mobile-close-btn,.cfe .mobile-overlay{display:none!important}
}
@media (max-width:1023px){
  .cfe .mobile-menu-btn{display:flex}
  .cfe .side.mobile-open{display:flex;width:280px;max-width:85vw;overflow-y:auto;box-shadow:10px 0 30px rgba(15,23,42,.15)}
  .cfe .mobile-close-btn{display:flex;align-items:center;justify-content:center;width:38px;height:38px;margin:10px 12px 0 auto;flex-shrink:0;border-radius:10px;color:#6d28d9;background:#f5f3ff}
  .cfe .mobile-overlay.show{display:block;position:fixed;inset:0;z-index:25;width:100%;height:100%;background:rgba(15,23,42,.48)}
  .cfe .top{padding-left:16px;padding-right:16px}
}
@media (min-width:1280px){
  .cfe .stats{grid-template-columns:repeat(4,1fr)}
}
`;

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Executions() {
  const navigate = useNavigate();
  const user = JSON.parse(
    localStorage.getItem("cloudforge_user") || "{}"
  );

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [executions, setExecutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedExecution, setSelectedExecution] = useState(null);

  const fetchExecutions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/executions");

      setExecutions(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      console.error("Execution history error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load execution history."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExecutions();
  }, []);

  const successful = executions.filter(
    (item) => item.status?.toUpperCase() === "SUCCESS"
  ).length;

  const failed = executions.filter(
    (item) => item.status?.toUpperCase() === "FAILED"
  ).length;

  const running = executions.filter(
    (item) =>
      item.status?.toUpperCase() === "RUNNING" ||
      item.status?.toUpperCase() === "PENDING"
  ).length;

  const filteredExecutions = executions.filter((item) => {
    const workflowName =
      item.workflowName || item.workflow?.name || "";

    const status = item.status || "";

    const searchTerm = search.toLowerCase();

    return (
      workflowName.toLowerCase().includes(searchTerm) ||
      status.toLowerCase().includes(searchTerm) ||
      String(item.id).includes(searchTerm)
    );
  });

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleString();
  };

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

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="cfe">
      <style>{CSS}</style>

      {/* Sidebar */}
      {mobileMenuOpen && (
        <button
          type="button"
          className="mobile-overlay show"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
        />
      )}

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
          <nav className="nav">
            <button
              onClick={() => {
                closeMobileMenu();
                navigate("/dashboard");
              }}
              className="nav-item nav-link"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </button>

            <button
              onClick={() => {
                closeMobileMenu();
                navigate("/workflows");
              }}
              className="nav-item nav-link"
            >
              <Workflow size={19} />
              Workflows
            </button>

            <button
              onClick={closeMobileMenu}
              className="nav-item nav-active"
            >
              <Activity size={19} />
              Executions
            </button>
          </nav>
        </div>
      </aside>

      {/* Main content */}
      <main className="main">
        <header className="top">
          <div className="top-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={21} />
            </button>
            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft size={18} />
              Back
            </button>
            <div className="top-title">
              <small>Workspace /</small>
              <h2>Executions</h2>
            </div>
          </div>

          <div className="top-right">
            <div className="user">
              <div className="user-text">
                <b>{user.name || "User"}</b>
                <small>{user.email || "CloudForge Account"}</small>
              </div>
              <div className="avatar">
                <Zap size={20} />
              </div>
            </div>
          </div>
        </header>

        <div className="page">
          {/* Page heading */}
          <section className="heading">
            <div>
              <div className="live">
                <Activity size={13} />
                LIVE ACTIVITY
              </div>

              <h1>Execution Overview</h1>

              <p>
                Monitor and review your workflow execution history.
              </p>
            </div>

            <div className="heading-actions">
              <button
                onClick={fetchExecutions}
                disabled={loading}
                className="btn btn-primary"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "spin" : ""}
                />
                Refresh
              </button>

              <button
                onClick={() => navigate("/workflows")}
                className="btn btn-outline"
              >
                <ArrowLeft size={17} />
                Back to Workflows
              </button>
            </div>
          </section>

          {/* Statistics */}
          <section className="stats">
            <StatCard
              title="Total Executions"
              value={executions.length}
              icon={<Activity size={21} />}
              color="violet"
            />

            <StatCard
              title="Successful"
              value={successful}
              icon={<CheckCircle2 size={21} />}
              color="emerald"
            />

            <StatCard
              title="Failed"
              value={failed}
              icon={<XCircle size={21} />}
              color="red"
            />

            <StatCard
              title="Running / Pending"
              value={running}
              icon={<Clock size={21} />}
              color="blue"
            />
          </section>

          {/* Execution table */}
          <section className="card">
            <div className="card-head">
              <div>
                <h2>Recent Executions</h2>
                <p>View your latest workflow activity.</p>
              </div>

              <div className="search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search executions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="error">
                {error}
              </div>
            )}

            {loading ? (
              <div className="state">
                <RefreshCw size={30} className="spin" />
                <p className="msg">
                  Loading execution history...
                </p>
              </div>
            ) : filteredExecutions.length === 0 ? (
              <div className="state">
                <div className="empty-icon tone-violet">
                  <Terminal size={29} />
                </div>

                <h3>No executions found</h3>

                <p className="sub">
                  Execute a workflow to see its execution history here.
                </p>

                <button
                  onClick={() => navigate("/workflows")}
                  className="btn btn-primary"
                >
                  Explore Workflows
                </button>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Execution</th>
                      <th>Workflow</th>
                      <th>Status</th>
                      <th>Date & Time</th>
                      <th className="r">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredExecutions.map((execution) => (
                      <tr key={execution.id}>
                        <td>
                          <span className="id">
                            #{execution.id}
                          </span>
                        </td>

                        <td>
                          <div className="wf">
                            <div className="wf-icon tone-violet">
                              <Workflow size={17} />
                            </div>

                            <div>
                              <b>
                                {execution.workflowName ||
                                  execution.workflow?.name ||
                                  "Unnamed workflow"}
                              </b>

                              <small>
                                Workflow #{execution.workflowId || execution.workflow?.id || "N/A"}
                              </small>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span
                            className={`badge ${getStatusStyle(
                              execution.status
                            )}`}
                          >
                            {execution.status === "SUCCESS" && (
                              <CheckCircle2 size={13} />
                            )}

                            {execution.status === "FAILED" && (
                              <XCircle size={13} />
                            )}

                            {execution.status}
                          </span>
                        </td>

                        <td>
                          <div className="date">
                            <CalendarDays size={15} />

                            {formatDate(
                              execution.createdAt ||
                              execution.startedAt
                            )}
                          </div>
                        </td>

                        <td className="r">
                          <button
                            onClick={() =>
                              setSelectedExecution(execution)
                            }
                            className="logs-btn"
                          >
                            <Eye size={15} />
                            View Logs
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="card-foot">
              Showing {filteredExecutions.length} of {executions.length} executions
            </div>
          </section>
        </div>
      </main>

      {/* Execution details modal */}
      {selectedExecution && (
        <div
          className="overlay"
          onClick={() => setSelectedExecution(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <small>EXECUTION DETAILS</small>

                <h2>
                  Execution #{selectedExecution.id}
                </h2>
              </div>

              <button
                onClick={() => setSelectedExecution(null)}
                className="close"
              >
                Close
              </button>
            </div>

            <div className="modal-body">
              <div className="info">
                <div>
                  <small>Workflow</small>
                  <p>
                    {selectedExecution.workflowName ||
                      selectedExecution.workflow?.name ||
                      "Unnamed workflow"}
                  </p>
                </div>

                <div>
                  <small>Status</small>
                  <p>{selectedExecution.status}</p>
                </div>

                <div>
                  <small>Started At</small>
                  <p className="sm">
                    {formatDate(selectedExecution.startedAt)}
                  </p>
                </div>

                <div>
                  <small>Completed At</small>
                  <p className="sm">
                    {formatDate(selectedExecution.completedAt)}
                  </p>
                </div>
              </div>

              <div>
                <div className="logs-title">
                  <Terminal size={17} />
                  <h3>Execution Logs</h3>
                </div>

                <pre>
                  {selectedExecution.executionLog ||
                    "No logs available."}
                </pre>
              </div>

              {selectedExecution.errorMessage && (
                <div className="err-box">
                  <b>Error Message</b>

                  <p>
                    {selectedExecution.errorMessage}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat">
      <div className="stat-top">
        <p>{title}</p>

        <div className={`stat-icon tone-${color}`}>
          {icon}
        </div>
      </div>

      <h3>{value}</h3>

      <small>Based on your execution history</small>
    </div>
  );
}

export default Executions;
