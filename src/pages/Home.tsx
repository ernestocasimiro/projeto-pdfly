import Header from "../components/Header";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container">
      <Header />
      <main className="hero" style={{ display: "flex", gap: 40, alignItems: "center", padding: "40px 0" }}>
        <div style={{ flex: 1 }}>
          <h1 style={{
            fontSize: 40,
            background: "linear-gradient(135deg,#1C1F4A,#7A2DF9)",
            WebkitBackgroundClip: "text",
            color: "transparent"
          }}>
            Smarter PDFs. Instantly.
          </h1>
          <p style={{ color: "#6b7280", marginTop: 12, maxWidth: 520 }}>
            AI-powered tools to merge, split, compress, convert, sign, and chat with your documents — fast, secure, and multilingual.
          </p>
          <div style={{ marginTop: 18 }}>
            <Link className="btn" to="/tools" style={{
              display: "inline-block",
              padding: "10px 16px",
              borderRadius: 8,
              color: "#fff",
              background: "linear-gradient(90deg,#7A2DF9,#4a1fcf)",
              textDecoration: "none"
            }}>
              Try free tools
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
