/* =========================================================
   COMPONENTE RAIZ — PORTAL SÃO MIGUEL ARCANJO
   Caminho: src/App.jsx
   ========================================================= */

import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CadastroPage from "./pages/CadastroPage";

export default function App() {
  const [paginaAtual, setPaginaAtual] = useState("home");

  function navegarPara(destino) {
    setPaginaAtual(destino);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-wrapper">
      <Header paginaAtual={paginaAtual} onNavigate={navegarPara} />

      {paginaAtual === "home" ? (
        <HomePage onNavigate={navegarPara} />
      ) : (
        <CadastroPage onNavigate={navegarPara} />
      )}

      <Footer onNavigate={navegarPara} />
    </div>
  );
}
