import React from "react";
import Header from "../components/Header";

const Premium: React.FC = () => {
  return (
    <div>
      <Header />
      <main className="p-6">
        <h1 className="text-3xl font-bold mb-4">Premium</h1>
        <p className="mb-4">
          Bem-vindo à área Premium! Aqui você terá acesso a funcionalidades exclusivas, como:
        </p>
        <ul className="list-disc list-inside mb-6">
          <li>Conversão ilimitada de PDFs</li>
          <li>Ferramentas avançadas de edição</li>
          <li>Suporte prioritário</li>
        </ul>
        <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Assinar Premium
        </button>
      </main>
    </div>
  );
};

export default Premium;
