import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0" }}>
      <div className="logo" style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: 700 }}>
        <svg width="36" height="36" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#1C1F4A" />
              <stop offset="100%" stopColor="#7A2DF9" />
            </linearGradient>
          </defs>
          <path fill="url(#g)" d="M8 14c0-3 3-6 6-6h26l10 10v28c0 3-3 6-6 6H14c-3 0-6-3-6-6V14z" />
        </svg>
        <span>PDFly</span>
      </div>
      <nav>
        <Link to="/tools" style={{ marginRight: 16, color: "#6b7280", textDecoration: "none" }}>Tools</Link>
        <Link to="/premium" style={{ marginRight: 16, color: "#6b7280", textDecoration: "none" }}>Premium</Link>
        <Link to="/dashboard" style={{ color: "#6b7280", textDecoration: "none" }}>Dashboard</Link>
      </nav>
    </header>
  );
}
