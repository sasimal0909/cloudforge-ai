import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Zap, Mail, Lock } from "lucide-react";
import api from "../services/api";

/* ------------------------------------------------------------------ */
/*  Styles (self-contained: works even if other CSS files interfere)   */
/* ------------------------------------------------------------------ */

const CSS = `
body{display:block!important;margin:0!important;padding:0!important;place-items:normal!important}
#root{max-width:none!important;width:100%!important;margin:0!important;padding:0!important;text-align:left!important}

.cfl{display:flex;align-items:center;justify-content:center;min-height:100vh;width:100%;padding:24px;
  font-family:system-ui,-apple-system,"Segoe UI",Roboto,Inter,sans-serif;color:#0f172a;line-height:1.5;
  position:relative;overflow:hidden;background:linear-gradient(135deg,#020617 0%,#20104b 55%,#4c1d95 100%)}
.cfl *,.cfl *::before,.cfl *::after{box-sizing:border-box;margin:0;padding:0}
.cfl a{text-decoration:none}
.cfl svg{flex-shrink:0}

.cfl .glow{position:absolute;width:380px;height:380px;border-radius:50%;filter:blur(90px)}
.cfl .glow-a{left:-120px;top:60px;background:rgba(139,92,246,.25)}
.cfl .glow-b{right:-80px;bottom:-40px;background:rgba(59,130,246,.25)}

.cfl .card{position:relative;width:100%;max-width:440px;padding:40px;border-radius:20px;background:#fff;box-shadow:0 30px 60px rgba(0,0,0,.4)}

.cfl .head{margin-bottom:32px;text-align:center}
.cfl .logo{display:flex;align-items:center;justify-content:center;width:56px;height:56px;margin:0 auto 16px;border-radius:14px;color:#fff;background:#7c3aed;box-shadow:0 10px 24px rgba(124,58,237,.35)}
.cfl h1{font-size:30px;font-weight:800;letter-spacing:-.02em;color:#0f172a}
.cfl .sub{margin-top:8px;color:#64748b}

.cfl form{display:flex;flex-direction:column;gap:20px}
.cfl label{display:block;margin-bottom:8px;font-size:14px;font-weight:600}
.cfl .field{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;transition:border-color .2s,box-shadow .2s}
.cfl .field:focus-within{border-color:#7c3aed;box-shadow:0 0 0 4px rgba(124,58,237,.15)}
.cfl .field svg{color:#94a3b8}
.cfl input{width:100%;border:0;outline:0;background:transparent;font:inherit;font-size:15px;color:#0f172a}
.cfl input::placeholder{color:#94a3b8}

.cfl .submit{width:100%;padding:13px;border:0;border-radius:10px;font:inherit;font-weight:700;color:#fff;background:#7c3aed;cursor:pointer;box-shadow:0 8px 20px rgba(124,58,237,.3);transition:background .2s,transform .2s}
.cfl .submit:hover:not(:disabled){background:#6d28d9;transform:translateY(-1px)}
.cfl .submit:disabled{opacity:.5;cursor:not-allowed}

.cfl .error{margin-top:16px;text-align:center;font-size:14px;color:#dc2626}
.cfl .foot{margin-top:24px;text-align:center;font-size:14px;color:#64748b}
.cfl .foot a{font-weight:700;color:#7c3aed}
.cfl .foot a:hover{color:#6d28d9}

@media (max-width:480px){
  .cfl{padding:16px}
  .cfl .card{padding:28px 22px}
}
`;

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);

      // Save JWT token separately
      localStorage.setItem("cloudforge_token", response.data.token);

      // Save logged-in user details
      localStorage.setItem(
        "cloudforge_user",
        JSON.stringify({
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
        })
      );

      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cfl">
      <style>{CSS}</style>
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      <div className="card">
        <div className="head">
          <div className="logo">
            <Zap size={30} />
          </div>

          <h1>CloudForge AI</h1>
          <p className="sub">Welcome back! Sign in to continue.</p>
        </div>

        <form onSubmit={handleLogin}>
          <div>
            <label htmlFor="email">Email Address</label>
            <div className="field">
              <Mail size={18} />
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <div className="field">
              <Lock size={18} />
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="submit">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {message && <p className="error">{message}</p>}

        <p className="foot">
          Don't have an account?{" "}
          <Link to="/register">Create account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;