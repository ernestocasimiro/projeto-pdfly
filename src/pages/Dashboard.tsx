import React from "react";
import Header from "../components/Header";

const Dashboard: React.FC = () => {
  // Exemplo de dados simulados
  const recentFiles = [
    { name: "Documento1.pdf", date: "10/11/2025" },
    { name: "Relatorio.pdf", date: "09/11/2025" },
    { name: "Contrato.pdf", date: "08/11/2025" },
  ];

  return (
    <div>
      <Header />
      <main className="p-6">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="mb-6">Aqui você pode acompanhar suas atividades recentes no PDFly:</p>
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">Arquivo</th>
              <th className="border border-gray-300 px-4 py-2">Data</th>
            </tr>
          </thead>
          <tbody>
            {recentFiles.map((file, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{file.name}</td>
                <td className="border border-gray-300 px-4 py-2">{file.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default Dashboard;
