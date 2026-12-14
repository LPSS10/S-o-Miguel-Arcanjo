/* =========================================================
   COMPONENTE DE RODAPÉ — PORTAL SÃO MIGUEL ARCANJO
   Caminho: src/components/Footer.jsx
   ========================================================= */

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">✦ Portal São Miguel Arcanjo</p>
          <p className="footer-copy">
            “Quis ut Deus?” — Devoção católica, Sagradas Escrituras e orações.
          </p>
        </div>

        <nav className="nav-menu" aria-label="Navegação do rodapé">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate("home")}
          >
            Orações
          </button>
          <button
            type="button"
            className="btn-gold"
            onClick={() => onNavigate("cadastro")}
          >
            Cadastrar Intenção
          </button>
        </nav>
      </div>
    </footer>
  );
}