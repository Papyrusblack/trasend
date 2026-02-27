import { useState, useEffect } from "react";

// ── Inject Google Fonts + global styles ──────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --green:   #1B4332;
      --green2:  #2D6A4F;
      --green3:  #52B788;
      --amber:   #F59E0B;
      --amber2:  #FCD34D;
      --cream:   #FFFBF5;
      --cream2:  #F5EDD9;
      --ink:     #12110F;
      --muted:   #6B6355;
      --border:  #D9CEBA;
      --danger:  #DC2626;
      --white:   #FFFFFF;
    }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--cream);
      color: var(--ink);
      min-height: 100vh;
    }

    h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }

    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      font-family: 'Syne', sans-serif; font-weight: 700; letter-spacing: 0.02em;
      border: none; cursor: pointer; border-radius: 8px; transition: all 0.18s ease;
      text-decoration: none;
    }
    .btn:active { transform: scale(0.97); }

    .btn-primary {
      background: var(--amber); color: var(--ink);
      padding: 14px 28px; font-size: 15px;
    }
    .btn-primary:hover { background: var(--amber2); box-shadow: 0 4px 16px rgba(245,158,11,0.35); }

    .btn-green {
      background: var(--green); color: var(--white);
      padding: 14px 28px; font-size: 15px;
    }
    .btn-green:hover { background: var(--green2); box-shadow: 0 4px 16px rgba(27,67,50,0.3); }

    .btn-outline {
      background: transparent; color: var(--green);
      border: 2px solid var(--green);
      padding: 12px 26px; font-size: 15px;
    }
    .btn-outline:hover { background: var(--green); color: var(--white); }

    .btn-sm {
      padding: 8px 18px; font-size: 13px;
    }

    .card {
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 28px;
    }

    .badge {
      display: inline-block; padding: 4px 12px; border-radius: 99px;
      font-size: 12px; font-weight: 600; font-family: 'Syne', sans-serif;
    }
    .badge-amber  { background: #FEF3C7; color: #92400E; }
    .badge-green  { background: #D1FAE5; color: #065F46; }
    .badge-red    { background: #FEE2E2; color: #991B1B; }
    .badge-gray   { background: #F3F4F6; color: #374151; }

    .input {
      width: 100%; padding: 12px 16px; border-radius: 8px;
      border: 1.5px solid var(--border); background: var(--cream);
      font-family: 'DM Sans', sans-serif; font-size: 15px; color: var(--ink);
      transition: border-color 0.15s;
      outline: none;
    }
    .input:focus { border-color: var(--green3); background: var(--white); }

    .label {
      display: block; font-size: 13px; font-weight: 500;
      color: var(--muted); margin-bottom: 6px; font-family: 'Syne', sans-serif;
      letter-spacing: 0.04em; text-transform: uppercase;
    }

    .select {
      width: 100%; padding: 12px 16px; border-radius: 8px;
      border: 1.5px solid var(--border); background: var(--cream);
      font-family: 'DM Sans', sans-serif; font-size: 15px; color: var(--ink);
      outline: none; cursor: pointer; appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6355' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
      background-repeat: no-repeat; background-position: right 16px center;
    }
    .select:focus { border-color: var(--green3); background-color: var(--white); }

    .divider {
      height: 1px; background: var(--border); margin: 20px 0;
    }

    /* Fade-in animation */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .fade-up { animation: fadeUp 0.4s ease forwards; }

    /* Modal overlay */
    .modal-overlay {
      position: fixed; inset: 0; background: rgba(18,17,15,0.6);
      display: flex; align-items: center; justify-content: center;
      z-index: 1000; padding: 20px;
      backdrop-filter: blur(4px);
    }
    .modal {
      background: var(--white); border-radius: 20px;
      width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto;
      padding: 36px; position: relative;
      animation: fadeUp 0.3s ease;
    }

    /* Nav */
    .nav {
      position: sticky; top: 0; z-index: 100;
      background: var(--green);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 32px; height: 64px;
    }

    /* Road pattern decoration */
    .road-decoration {
      display: flex; align-items: center; gap: 6px;
    }
    .road-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: var(--amber);
    }
    .road-line {
      height: 2px; flex: 1; background: var(--amber); opacity: 0.4;
      min-width: 20px;
    }

    /* Stats row */
    .stat-card {
      background: var(--white); border-radius: 12px;
      border: 1px solid var(--border);
      padding: 20px 24px;
    }
    .stat-value {
      font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800;
      color: var(--green);
    }
    .stat-label {
      font-size: 13px; color: var(--muted); margin-top: 2px;
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--cream2); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

    /* Responsive */
    @media (max-width: 640px) {
      .nav { padding: 0 16px; }
      .modal { padding: 24px; }
    }
  `}</style>
);

// ── Mock Data ────────────────────────────────────────────────────────────────
const ROUTES = [
  "Lagos → Ibadan", "Lagos → Abeokuta", "Lagos → Ife",
  "Lagos → Abuja", "Abuja → Kano", "Ibadan → Osogbo",
  "Lagos → Benin City", "Abuja → Kaduna", "Port Harcourt → Owerri",
  "Enugu → Onitsha",
];

const PACKAGE_SIZES = [
  { value: "document", label: "Document", surcharge: 0 },
  { value: "small",    label: "Small parcel (gadgets, clothing)", surcharge: 500 },
  { value: "medium",   label: "Medium parcel (shoes, appliances)", surcharge: 1500 },
  { value: "large",    label: "Large parcel (bulk goods)", surcharge: 3000 },
];

const INITIAL_DELIVERIES = [
  {
    id: "d1", senderId: "u_demo_sender",
    senderName: "Tunde Bakare", route: "Lagos → Ibadan",
    packageSize: "small", description: "Pair of sneakers for my brother",
    fee: 3500, status: "open", createdAt: "2025-02-25",
    travelerId: null, travelerName: null,
  },
  {
    id: "d2", senderId: "u_demo_sender",
    senderName: "Amaka Obi", route: "Lagos → Abuja",
    packageSize: "document", description: "Legal documents — urgent",
    fee: 5000, status: "open", createdAt: "2025-02-26",
    travelerId: null, travelerName: null,
  },
  {
    id: "d3", senderId: "u_other",
    senderName: "Chidi Nwosu", route: "Abuja → Kano",
    packageSize: "medium", description: "Electronics package",
    fee: 6500, status: "open", createdAt: "2025-02-26",
    travelerId: null, travelerName: null,
  },
];

// ── Pricing helper ───────────────────────────────────────────────────────────
function calcFee(route, packageSize) {
  const baseFare = 1000;
  const distanceMap = {
    "Lagos → Ibadan": 130, "Lagos → Abeokuta": 100, "Lagos → Ife": 215,
    "Lagos → Abuja": 780, "Abuja → Kano": 350, "Ibadan → Osogbo": 90,
    "Lagos → Benin City": 320, "Abuja → Kaduna": 185,
    "Port Harcourt → Owerri": 120, "Enugu → Onitsha": 70,
  };
  const km = distanceMap[route] || 150;
  const distCharge = km * 35;
  const pkg = PACKAGE_SIZES.find(p => p.value === packageSize) || PACKAGE_SIZES[0];
  return baseFare + distCharge + pkg.surcharge;
}

// ── Icons (inline SVG) ───────────────────────────────────────────────────────
const Icon = {
  logo: () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="8" fill="#F59E0B"/>
      <path d="M6 18 L11 10 L16 15 L21 8" stroke="#1B4332" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="21" cy="8" r="2.5" fill="#1B4332"/>
    </svg>
  ),
  package: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  truck: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
      <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  ),
  user: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  plus: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  arrow: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  ),
  check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  x: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  map: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
      <line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>
    </svg>
  ),
  naira: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 18V6l14 12V6"/><line x1="3" y1="10" x2="21" y2="10"/>
      <line x1="3" y1="14" x2="21" y2="14"/>
    </svg>
  ),
  logout: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
      <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  ),
};

// ── Nav ──────────────────────────────────────────────────────────────────────
function Nav({ user, onLogout, onLogin }) {
  return (
    <nav className="nav">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Icon.logo />
        <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20, color: "#FFFBF5", letterSpacing: "-0.02em" }}>
          TraSend
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {user ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: "rgba(245,158,11,0.2)", border: "2px solid #F59E0B",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#FCD34D",
              }}>
                <Icon.user />
              </div>
              <div>
                <div style={{ color: "#FFFBF5", fontSize: 13, fontWeight: 600, fontFamily: "Syne" }}>{user.name}</div>
                <div style={{ color: "rgba(255,251,245,0.5)", fontSize: 11, textTransform: "capitalize" }}>{user.role}</div>
              </div>
            </div>
            <button onClick={onLogout} style={{
              background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8,
              padding: "8px 10px", cursor: "pointer", color: "#FFFBF5", display: "flex", alignItems: "center",
            }} title="Log out">
              <Icon.logout />
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-outline btn-sm" style={{ color: "#FFFBF5", borderColor: "rgba(255,251,245,0.4)" }}
              onClick={() => onLogin("login")}>
              Log in
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => onLogin("signup")}>
              Get Started
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

// ── Auth Modal ───────────────────────────────────────────────────────────────
function AuthModal({ mode: initialMode, onClose, onAuth }) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    setError("");
    if (mode === "signup") {
      if (!role) { setError("Please choose your role."); return; }
      if (!form.name || !form.email || !form.phone) { setError("Please fill all fields."); return; }
      onAuth({ id: "u_" + Date.now(), name: form.name, email: form.email, phone: form.phone, role });
    } else {
      if (!form.email) { setError("Please enter your email."); return; }
      // Demo: any email logs in as sender by default (in production, look up DB)
      const demoRole = form.email.includes("traveler") ? "traveler" : "sender";
      const demoName = form.email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      onAuth({ id: "u_" + Date.now(), name: demoName, email: form.email, phone: "—", role: demoRole });
    }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16, background: "none", border: "none",
          cursor: "pointer", color: "var(--muted)", padding: 4,
        }}>
          <Icon.x />
        </button>

        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <Icon.logo />
            <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18 }}>TraSend</span>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>
            {mode === "signup" ? "Join the smarter way to send across Nigeria." : "Log in to continue."}
          </p>
        </div>

        {mode === "signup" && (
          <>
            <label className="label">I want to</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[
                { r: "sender", icon: <Icon.package />, title: "Send packages", sub: "Ship items via travelers" },
                { r: "traveler", icon: <Icon.truck />, title: "Deliver & earn", sub: "Earn money on your trips" },
              ].map(({ r, icon, title, sub }) => (
                <button key={r} onClick={() => setRole(r)} style={{
                  padding: "16px 12px", borderRadius: 12, cursor: "pointer", textAlign: "left",
                  border: `2px solid ${role === r ? "var(--green)" : "var(--border)"}`,
                  background: role === r ? "var(--green)" : "var(--cream)",
                  color: role === r ? "var(--white)" : "var(--ink)",
                  transition: "all 0.18s",
                }}>
                  <div style={{ marginBottom: 6, opacity: role === r ? 1 : 0.6 }}>{icon}</div>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14 }}>{title}</div>
                  <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{sub}</div>
                </button>
              ))}
            </div>
          </>
        )}

        <form onSubmit={submit}>
          {mode === "signup" && (
            <div style={{ marginBottom: 14 }}>
              <label className="label">Full Name</label>
              <input className="input" placeholder="e.g. Tunde Bakare"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
          )}
          <div style={{ marginBottom: 14 }}>
            <label className="label">Email Address</label>
            <input className="input" type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          {mode === "signup" && (
            <div style={{ marginBottom: 14 }}>
              <label className="label">Phone Number</label>
              <input className="input" type="tel" placeholder="+234 ..."
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
          )}
          <div style={{ marginBottom: 20 }}>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>

          {error && (
            <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 16 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-green" style={{ width: "100%", fontSize: 15, padding: "14px" }}>
            {mode === "signup" ? "Create Account" : "Log In"} <Icon.arrow />
          </button>
        </form>

        <div className="divider" />
        <p style={{ textAlign: "center", fontSize: 14, color: "var(--muted)" }}>
          {mode === "signup" ? "Already have an account? " : "New to TraSend? "}
          <button onClick={() => setMode(mode === "signup" ? "login" : "signup")}
            style={{ color: "var(--green)", fontWeight: 600, background: "none", border: "none", cursor: "pointer", fontFamily: "Syne" }}>
            {mode === "signup" ? "Log in" : "Sign up"}
          </button>
        </p>

        {mode === "login" && (
          <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", marginTop: 12 }}>
            💡 Tip: Include "traveler" in your email to log in as a traveler demo.
          </p>
        )}
      </div>
    </div>
  );
}

// ── Landing Page ─────────────────────────────────────────────────────────────
function Landing({ onCTA }) {
  return (
    <div className="fade-up">
      {/* Hero */}
      <div style={{
        background: "var(--green)",
        padding: "72px 32px 80px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Background texture */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
          backgroundSize: "12px 12px",
        }} />
        {/* Decorative circles */}
        <div style={{
          position: "absolute", right: -60, top: -60, width: 300, height: 300,
          borderRadius: "50%", background: "rgba(245,158,11,0.12)", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", right: 40, top: 40, width: 150, height: 150,
          borderRadius: "50%", background: "rgba(245,158,11,0.08)", pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 640, margin: "0 auto", position: "relative" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)",
            borderRadius: 99, padding: "6px 14px", marginBottom: 24,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#F59E0B", animation: "pulse 2s infinite" }} />
            <span style={{ color: "#FCD34D", fontSize: 13, fontFamily: "Syne", fontWeight: 600 }}>Now in pilot — Lagos corridor</span>
          </div>

          <h1 style={{
            fontSize: "clamp(36px, 6vw, 56px)", fontWeight: 800, lineHeight: 1.08,
            color: "#FFFBF5", letterSpacing: "-0.03em", marginBottom: 20,
          }}>
            Send anything,<br />
            <span style={{ color: "#F59E0B" }}>anywhere in Nigeria.</span>
          </h1>

          <p style={{ color: "rgba(255,251,245,0.7)", fontSize: 17, lineHeight: 1.65, marginBottom: 36, maxWidth: 480 }}>
            TraSend connects people who need to send packages with travelers already heading that way — faster, cheaper, and more reliable than the bus park.
          </p>

          {/* Route visualizer */}
          <div style={{
            background: "rgba(255,251,245,0.07)", borderRadius: 14, padding: "16px 20px",
            display: "flex", alignItems: "center", gap: 12, marginBottom: 36, maxWidth: 420,
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", border: "2px solid #52B788", background: "transparent" }} />
              <div style={{ width: 2, height: 24, background: "rgba(255,251,245,0.2)", margin: "0 4px" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B" }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "#52B788", fontSize: 13, marginBottom: 10 }}>Lagos, Yaba</div>
              <div style={{ color: "#FFFBF5", fontSize: 15, fontWeight: 600, fontFamily: "Syne" }}>Ibadan, Bodija</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "#F59E0B", fontFamily: "Syne", fontWeight: 800, fontSize: 18 }}>₦3,500</div>
              <div style={{ color: "rgba(255,251,245,0.5)", fontSize: 12 }}>2 travelers available</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={() => onCTA("signup")} style={{ fontSize: 16, padding: "16px 32px" }}>
              Start Sending <Icon.arrow />
            </button>
            <button className="btn btn-outline" onClick={() => onCTA("signup")}
              style={{ color: "#FFFBF5", borderColor: "rgba(255,251,245,0.4)", fontSize: 16 }}>
              Earn as Traveler
            </button>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding: "72px 32px", maxWidth: 860, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ color: "var(--green3)", fontFamily: "Syne", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>How it works</p>
          <h2 style={{ fontSize: 32, fontWeight: 800 }}>Send in 3 simple steps</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
          {[
            { n: "01", title: "Post your request", body: "Describe your package, choose your route, and set a pickup spot. Takes 2 minutes." },
            { n: "02", title: "A traveler claims it", body: "Verified travelers on the same route accept your request and carry your package." },
            { n: "03", title: "Receive & confirm", body: "Your recipient confirms delivery. Payment is released to the traveler. Done." },
          ].map(({ n, title, body }) => (
            <div key={n} style={{ padding: "28px 24px", borderRadius: 16, background: "var(--white)", border: "1px solid var(--border)" }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10, background: "var(--cream2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Syne", fontWeight: 800, fontSize: 15, color: "var(--green)", marginBottom: 16,
              }}>{n}</div>
              <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{title}</h3>
              <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.6 }}>{body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust features */}
      <div style={{ background: "var(--cream2)", padding: "56px 32px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
          {[
            { emoji: "🛡️", title: "Verified Travelers", body: "Every traveler goes through ID verification before their first delivery." },
            { emoji: "💰", title: "Escrow Payments", body: "Funds are held securely until your recipient confirms delivery." },
            { emoji: "📍", title: "Live Tracking", body: "Know where your package is at every stage of the journey." },
            { emoji: "⭐", title: "Ratings & Reviews", body: "Build trust through a transparent community review system." },
          ].map(({ emoji, title, body }) => (
            <div key={title} style={{ display: "flex", gap: 14 }}>
              <div style={{ fontSize: 24, flexShrink: 0, lineHeight: 1 }}>{emoji}</div>
              <div>
                <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{title}</div>
                <div style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.6 }}>{body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA banner */}
      <div style={{ padding: "72px 32px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, marginBottom: 16 }}>
          Ready to try it?
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: 32, fontSize: 16 }}>
          Join our pilot launch on the Lagos-Ibadan corridor.
        </p>
        <button className="btn btn-green" onClick={() => onCTA("signup")} style={{ fontSize: 16, padding: "16px 40px" }}>
          Create Free Account <Icon.arrow />
        </button>
      </div>
    </div>
  );
}

// ── Sender Dashboard ─────────────────────────────────────────────────────────
function SenderDashboard({ user, deliveries, onNewDelivery, onConfirmDelivery }) {
  const [showForm, setShowForm] = useState(false);
  const myDeliveries = deliveries.filter(d => d.senderId === user.id || d.senderId === "u_demo_sender");

  const stats = {
    total: myDeliveries.length,
    active: myDeliveries.filter(d => d.status === "open" || d.status === "claimed").length,
    completed: myDeliveries.filter(d => d.status === "delivered").length,
  };

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px" }} className="fade-up">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Good afternoon, {user.name.split(" ")[0]} 👋</h1>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>Manage your deliveries and track your packages.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Icon.plus /> New Delivery
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Sent</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#D97706" }}>{stats.active}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#059669" }}>{stats.completed}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      {/* Delivery list */}
      <h2 style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Your Deliveries</h2>

      {myDeliveries.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "48px 24px" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📦</div>
          <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No deliveries yet</h3>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 20 }}>Post your first delivery request to get started.</p>
          <button className="btn btn-green" onClick={() => setShowForm(true)}>
            <Icon.plus /> Post a Delivery
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {myDeliveries.map(d => (
            <DeliveryCard key={d.id} delivery={d} role="sender" onConfirm={() => onConfirmDelivery(d.id)} />
          ))}
        </div>
      )}

      {showForm && (
        <NewDeliveryModal user={user} onClose={() => setShowForm(false)} onSubmit={(data) => { onNewDelivery(data); setShowForm(false); }} />
      )}
    </div>
  );
}

// ── New Delivery Modal ───────────────────────────────────────────────────────
function NewDeliveryModal({ user, onClose, onSubmit }) {
  const [form, setForm] = useState({ route: "", packageSize: "small", description: "", recipientName: "", recipientPhone: "" });
  const [error, setError] = useState("");

  const fee = form.route ? calcFee(form.route, form.packageSize) : null;

  function submit(e) {
    e.preventDefault();
    if (!form.route) { setError("Please choose a route."); return; }
    if (!form.description) { setError("Please describe your package."); return; }
    if (!form.recipientName || !form.recipientPhone) { setError("Please enter recipient details."); return; }
    onSubmit({
      id: "d_" + Date.now(),
      senderId: user.id,
      senderName: user.name,
      route: form.route,
      packageSize: form.packageSize,
      description: form.description,
      recipientName: form.recipientName,
      recipientPhone: form.recipientPhone,
      fee,
      status: "open",
      createdAt: new Date().toISOString().split("T")[0],
      travelerId: null, travelerName: null,
    });
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 520 }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}>
          <Icon.x />
        </button>

        <h2 style={{ fontWeight: 800, fontSize: 22, marginBottom: 6 }}>Post a Delivery</h2>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 24 }}>Fill in the details and we'll match you with a traveler.</p>

        <form onSubmit={submit}>
          <div style={{ marginBottom: 14 }}>
            <label className="label">Route</label>
            <select className="select" value={form.route} onChange={e => setForm({ ...form, route: e.target.value })}>
              <option value="">Select route...</option>
              {ROUTES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label className="label">Package Size</label>
            <select className="select" value={form.packageSize} onChange={e => setForm({ ...form, packageSize: e.target.value })}>
              {PACKAGE_SIZES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label className="label">Package Description</label>
            <textarea className="input" rows={3} placeholder="What are you sending? Be specific to help the traveler."
              style={{ resize: "vertical" }}
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
            <div>
              <label className="label">Recipient Name</label>
              <input className="input" placeholder="Full name" value={form.recipientName} onChange={e => setForm({ ...form, recipientName: e.target.value })} />
            </div>
            <div>
              <label className="label">Recipient Phone</label>
              <input className="input" placeholder="+234..." value={form.recipientPhone} onChange={e => setForm({ ...form, recipientPhone: e.target.value })} />
            </div>
          </div>

          {fee && (
            <div style={{
              background: "var(--cream2)", borderRadius: 12, padding: "16px 20px",
              display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20,
              border: "1px solid var(--border)",
            }}>
              <div>
                <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 13, color: "var(--muted)", marginBottom: 2 }}>ESTIMATED FEE</div>
                <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "Syne", color: "var(--green)" }}>₦{fee.toLocaleString()}</div>
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", textAlign: "right", lineHeight: 1.6 }}>
                75% goes to traveler<br />25% platform fee
              </div>
            </div>
          )}

          {error && <div style={{ background: "#FEE2E2", color: "#991B1B", padding: "10px 14px", borderRadius: 8, fontSize: 13, marginBottom: 16 }}>{error}</div>}

          <button type="submit" className="btn btn-green" style={{ width: "100%" }}>
            Post Delivery Request <Icon.arrow />
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Traveler Dashboard ───────────────────────────────────────────────────────
function TravelerDashboard({ user, deliveries, onClaimDelivery }) {
  const [filterRoute, setFilterRoute] = useState("");
  const myDeliveries = deliveries.filter(d => d.travelerId === user.id);
  const openDeliveries = deliveries.filter(d =>
    d.status === "open" && (!filterRoute || d.route === filterRoute)
  );

  const totalEarned = myDeliveries
    .filter(d => d.status === "delivered")
    .reduce((sum, d) => sum + Math.floor(d.fee * 0.75), 0);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px" }} className="fade-up">
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Traveler Dashboard</h1>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>Pick up deliveries along your route and earn extra income.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
        <div className="stat-card">
          <div className="stat-value">{myDeliveries.length}</div>
          <div className="stat-label">Deliveries</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{myDeliveries.filter(d => d.status === "claimed").length}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "#059669" }}>₦{totalEarned.toLocaleString()}</div>
          <div className="stat-label">Total Earned</div>
        </div>
      </div>

      {/* Filter */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <h2 style={{ fontWeight: 700, fontSize: 17 }}>Available Requests ({openDeliveries.length})</h2>
        <select className="select" style={{ width: "auto", minWidth: 180 }} value={filterRoute} onChange={e => setFilterRoute(e.target.value)}>
          <option value="">All routes</option>
          {ROUTES.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      {openDeliveries.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "48px 24px" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🚗</div>
          <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No open requests on this route</h3>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>Try a different route or check back soon.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {openDeliveries.map(d => (
            <DeliveryCard key={d.id} delivery={d} role="traveler" onClaim={() => onClaimDelivery(d.id, user)} />
          ))}
        </div>
      )}

      {myDeliveries.length > 0 && (
        <>
          <h2 style={{ fontWeight: 700, fontSize: 17, marginTop: 40, marginBottom: 16 }}>My Active Deliveries</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {myDeliveries.map(d => (
              <DeliveryCard key={d.id} delivery={d} role="traveler-owned" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── Delivery Card ────────────────────────────────────────────────────────────
function DeliveryCard({ delivery: d, role, onClaim, onConfirm }) {
  const [expanded, setExpanded] = useState(false);
  const statusConfig = {
    open:      { label: "Open",      cls: "badge-amber" },
    claimed:   { label: "Claimed",   cls: "badge-green" },
    delivered: { label: "Delivered", cls: "badge-green" },
    cancelled: { label: "Cancelled", cls: "badge-red" },
  };
  const { label, cls } = statusConfig[d.status] || statusConfig.open;
  const travelerEarns = Math.floor(d.fee * 0.75);

  return (
    <div className="card" style={{ cursor: "pointer" }} onClick={() => setExpanded(!expanded)}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
            <span className={`badge ${cls}`}>{label}</span>
            <span style={{ color: "var(--muted)", fontSize: 13 }}>{d.createdAt}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ color: "var(--green3)", display: "flex" }}><Icon.map /></div>
            <span style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16 }}>{d.route}</span>
          </div>

          <p style={{ color: "var(--muted)", fontSize: 14 }}>
            {d.description}
            {role === "sender" && d.travelerName && (
              <span> · Traveler: <strong style={{ color: "var(--ink)" }}>{d.travelerName}</strong></span>
            )}
            {role !== "sender" && (
              <span> · From: <strong style={{ color: "var(--ink)" }}>{d.senderName}</strong></span>
            )}
          </p>
        </div>

        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 20, color: "var(--green)" }}>
            ₦{d.fee.toLocaleString()}
          </div>
          {(role === "traveler") && (
            <div style={{ fontSize: 12, color: "var(--green3)" }}>You earn ₦{travelerEarns.toLocaleString()}</div>
          )}
          <div style={{ fontSize: 12, color: "var(--muted)", textTransform: "capitalize" }}>
            {PACKAGE_SIZES.find(p => p.value === d.packageSize)?.label?.split(" ")[0] || d.packageSize}
          </div>
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 16 }}>
            <div>
              <div className="label" style={{ marginBottom: 2 }}>Package Size</div>
              <div style={{ fontSize: 14 }}>{PACKAGE_SIZES.find(p => p.value === d.packageSize)?.label}</div>
            </div>
            {d.recipientName && (
              <div>
                <div className="label" style={{ marginBottom: 2 }}>Recipient</div>
                <div style={{ fontSize: 14 }}>{d.recipientName}</div>
              </div>
            )}
            {d.recipientPhone && (
              <div>
                <div className="label" style={{ marginBottom: 2 }}>Recipient Phone</div>
                <div style={{ fontSize: 14 }}>{d.recipientPhone}</div>
              </div>
            )}
          </div>

          {role === "traveler" && d.status === "open" && (
            <button className="btn btn-green" onClick={e => { e.stopPropagation(); onClaim?.(); }}
              style={{ width: "100%" }}>
              <Icon.check /> Claim This Delivery — Earn ₦{travelerEarns.toLocaleString()}
            </button>
          )}

          {role === "sender" && d.status === "claimed" && (
            <button className="btn btn-primary" onClick={e => { e.stopPropagation(); onConfirm?.(); }}
              style={{ width: "100%" }}>
              <Icon.check /> Confirm Package Delivered
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ── Admin Dashboard ──────────────────────────────────────────────────────────
function AdminDashboard({ deliveries }) {
  const stats = {
    total: deliveries.length,
    open: deliveries.filter(d => d.status === "open").length,
    claimed: deliveries.filter(d => d.status === "claimed").length,
    delivered: deliveries.filter(d => d.status === "delivered").length,
    revenue: deliveries.filter(d => d.status === "delivered").reduce((s, d) => s + Math.floor(d.fee * 0.25), 0),
  };

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }} className="fade-up">
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Admin Overview</h1>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>Platform activity at a glance.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 36 }}>
        {[
          { label: "Total Deliveries", value: stats.total, color: "var(--green)" },
          { label: "Open Requests", value: stats.open, color: "#D97706" },
          { label: "In Transit", value: stats.claimed, color: "#2563EB" },
          { label: "Completed", value: stats.delivered, color: "#059669" },
          { label: "Platform Revenue", value: `₦${stats.revenue.toLocaleString()}`, color: "var(--green)" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-value" style={{ color: s.color, fontSize: 24 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>All Deliveries</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--border)" }}>
              {["Sender", "Route", "Size", "Fee", "Status", "Traveler"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: "var(--muted)", fontFamily: "Syne", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {deliveries.map((d, i) => {
              const { label, cls } = {
                open: { label: "Open", cls: "badge-amber" },
                claimed: { label: "Claimed", cls: "badge-green" },
                delivered: { label: "Done", cls: "badge-green" },
                cancelled: { label: "Cancelled", cls: "badge-red" },
              }[d.status] || { label: d.status, cls: "badge-gray" };
              return (
                <tr key={d.id} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "transparent" : "rgba(245,237,217,0.3)" }}>
                  <td style={{ padding: "12px 16px", fontWeight: 500 }}>{d.senderName}</td>
                  <td style={{ padding: "12px 16px" }}>{d.route}</td>
                  <td style={{ padding: "12px 16px", textTransform: "capitalize" }}>{d.packageSize}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "Syne", fontWeight: 700 }}>₦{d.fee.toLocaleString()}</td>
                  <td style={{ padding: "12px 16px" }}><span className={`badge ${cls}`}>{label}</span></td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{d.travelerName || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState(null); // "login" | "signup" | null
  const [deliveries, setDeliveries] = useState(INITIAL_DELIVERIES);
  const [view, setView] = useState("home"); // "home" | "dashboard" | "admin"
  const [toast, setToast] = useState(null);

  function showToast(msg, type = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  function handleAuth(userData) {
    setUser(userData);
    setAuthMode(null);
    setView("dashboard");
    showToast(`Welcome, ${userData.name.split(" ")[0]}! 🎉`);
  }

  function handleLogout() {
    setUser(null);
    setView("home");
    showToast("You've been logged out.", "info");
  }

  function handleNewDelivery(data) {
    setDeliveries(prev => [data, ...prev]);
    showToast("Delivery posted! Matching you with a traveler... 📦");
  }

  function handleClaimDelivery(id, traveler) {
    setDeliveries(prev => prev.map(d =>
      d.id === id ? { ...d, status: "claimed", travelerId: traveler.id, travelerName: traveler.name } : d
    ));
    showToast(`You claimed this delivery! Earn ₦${Math.floor(deliveries.find(d => d.id === id)?.fee * 0.75).toLocaleString()} on delivery. 🚗`);
  }

  function handleConfirmDelivery(id) {
    setDeliveries(prev => prev.map(d => d.id === id ? { ...d, status: "delivered" } : d));
    showToast("Delivery confirmed! Payment released to traveler. ✅");
  }

  const isAdmin = user?.email?.includes("admin");

  return (
    <>
      <GlobalStyles />

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          background: toast.type === "info" ? "var(--ink)" : "var(--green)",
          color: "#FFFBF5", padding: "12px 24px", borderRadius: 99,
          fontFamily: "Syne", fontWeight: 600, fontSize: 14,
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)", zIndex: 9999,
          animation: "fadeUp 0.3s ease", whiteSpace: "nowrap",
        }}>
          {toast.msg}
        </div>
      )}

      <Nav user={user} onLogout={handleLogout} onLogin={setAuthMode} />

      {/* Sub-nav for logged-in users */}
      {user && (
        <div style={{ background: "var(--cream2)", borderBottom: "1px solid var(--border)", padding: "0 32px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", gap: 0 }}>
            {[
              { key: "dashboard", label: user.role === "traveler" ? "Find Deliveries" : "My Deliveries", icon: <Icon.package /> },
              ...(isAdmin ? [{ key: "admin", label: "Admin View", icon: <Icon.map /> }] : []),
            ].map(tab => (
              <button key={tab.key} onClick={() => setView(tab.key)} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "14px 20px", background: "none", border: "none",
                borderBottom: view === tab.key ? "2px solid var(--green)" : "2px solid transparent",
                color: view === tab.key ? "var(--green)" : "var(--muted)",
                fontFamily: "Syne", fontWeight: 600, fontSize: 14, cursor: "pointer",
                transition: "color 0.15s", marginBottom: -1,
              }}>
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Page content */}
      <main>
        {!user && view === "home" && (
          <Landing onCTA={mode => setAuthMode(mode)} />
        )}
        {user && view === "dashboard" && user.role === "sender" && (
          <SenderDashboard user={user} deliveries={deliveries} onNewDelivery={handleNewDelivery} onConfirmDelivery={handleConfirmDelivery} />
        )}
        {user && view === "dashboard" && user.role === "traveler" && (
          <TravelerDashboard user={user} deliveries={deliveries} onClaimDelivery={handleClaimDelivery} />
        )}
        {user && view === "admin" && (
          <AdminDashboard deliveries={deliveries} />
        )}
      </main>

      {/* Auth Modal */}
      {authMode && (
        <AuthModal mode={authMode} onClose={() => setAuthMode(null)} onAuth={handleAuth} />
      )}
    </>
  );
}
