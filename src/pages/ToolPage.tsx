import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";

export default function ToolPage() {
  const { toolName } = useParams();

  return (
    <div className="container">
      <Header />
      <main style={{ textAlign: "center", marginTop: 60 }}>
        <h1 style={{
          fontSize: 32,
          background: "linear-gradient(135deg,#1C1F4A,#7A2DF9)",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}>
          {toolName?.toUpperCase()} Tool
        </h1>
        <p style={{ color: "#6b7280" }}>Aqui será o conteúdo dinâmico para a ferramenta <strong>{toolName}</strong>.</p>
        <Link to="/tools" style={{ color: "#7A2DF9", textDecoration: "none" }}>← Voltar para as ferramentas</Link>
      </main>
    </div>
  );
}
