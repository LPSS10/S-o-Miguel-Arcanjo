/* =========================================================
   COMPONENTE DE CABEÇALHO — PORTAL SÃO MIGUEL ARCANJO
   Caminho: src/components/Header.jsx
   ========================================================= */

export default function Header({ paginaAtual, onNavigate }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate("home")}
          aria-label="Voltar para a página inicial"
        >
          <span className="brand-symbol" aria-hidden="true">
            ✦
          </span>
          <span className="brand-name">São Miguel Arcanjo</span>
        </button>

        <nav className="nav-menu" aria-label="Navegação principal">
          <button
            type="button"
            className={`nav-btn ${paginaAtual === "home" ? "active" : ""}`}
            onClick={() => onNavigate("home")}
          >
            Início e Orações
          </button>
          <button
            type="button"
            className={`nav-btn ${paginaAtual === "cadastro" ? "active" : ""}`}
            onClick={() => onNavigate("cadastro")}
          >
            Cadastro e Intenções
          </button>
        </nav>
      </div>
    </header>
  );
}