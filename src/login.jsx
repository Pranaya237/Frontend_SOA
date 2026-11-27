import { useState } from "react";
import axios from "axios";
import Home from "./Home";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault(); setErrorMessage(""); setLoading(true);
    try {
      const response = await axios.post("/api/users/login", { email: email.trim().toLowerCase(), password });
      if (!response.data.token) throw new Error("Login response did not include a token");
      localStorage.setItem("token", response.data.token); setLoggedIn(true);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Invalid email or password"); console.error("Login failed:", error);
    } finally { setLoading(false); }
  };
  if (loggedIn) return <Home onLogout={() => { localStorage.removeItem("token"); setLoggedIn(false); }} />;
    return <main className="login-page"><section className="login-story"><div className="brand"><span className="brand-mark">H</span><span>Harbor House<span className="brand-dot">.</span></span></div><div className="story-copy"><p className="eyebrow light-eyebrow">Multi-property hospitality management</p><h1>Make every stay feel <em>effortless.</em></h1><p>One calm workspace for reservations, rooms, guests, and performance across your entire property portfolio.</p></div><div className="story-footer"><span>Trusted by independent properties</span><span className="story-line" /><span>Est. 2018</span></div><div className="story-shape shape-one" /><div className="story-shape shape-two" /><div className="story-grid" /></section><section className="login-panel"><div className="login-panel-inner"><div className="mobile-brand"><span className="brand-mark">H</span><span>Harbor House<span className="brand-dot">.</span></span></div><div className="login-heading"><p className="eyebrow">Welcome back</p><h2>Sign in to your workspace</h2><p>Manage your property with clarity and confidence.</p></div><form className="login-form" onSubmit={handleLogin}><label>Email address<div className="input-wrap"><span>@</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@harborhouse.com" required /></div></label><label>Password<div className="input-wrap"><span>*</span><input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button></div></label><div className="form-options"><label className="check-label"><input type="checkbox" /> <span>Remember me</span></label><button type="button" className="text-button" onClick={() => setErrorMessage("Please contact your property administrator to reset your password.")}>Forgot password?</button></div>{errorMessage && <div className="form-error">{errorMessage}</div>}<button className="login-button" type="submit" disabled={loading}>{loading ? "Signing you in..." : "Sign in"}<span>→</span></button></form><div className="login-note"><span className="secure-icon">*</span><span>Your workspace is protected with secure access.</span></div></div><p className="login-copyright">© 2024 Harbor House <span>•</span> Privacy <span>•</span> Terms</p></section></main>;
}
export default Login;
