/* =========================================================
   COMPONENTE CARD DE ORAÇÃO — PORTAL SÃO MIGUEL ARCANJO
   Caminho: src/components/PrayerCard.jsx
   ========================================================= */

import { useState } from "react";

const nomesCategorias = {
  protecao: "Proteção e Combate",
  consagracao: "Consagração",
  devocao: "Devoção Diária"
};

export default function PrayerCard({ oracao }) {
  const [copiado, setCopiado] = useState(false);

  function handleCopiar() {
    const textoParaCopiar = `${oracao.titulo}\n(${oracao.origem})\n\n${oracao.resumo}\n\nOrientação: ${oracao.orientacao}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(textoParaCopiar);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    }
  }

  return (
    <article className="prayer-card">
      <div>
        <div className="prayer-meta">
          <span className="prayer-badge">
            {nomesCategorias[oracao.categoria] || oracao.categoria}
          </span>
          <span className="prayer-time">⏱ {oracao.tempoLeitura}</span>
        </div>

        <h3>{oracao.titulo}</h3>
        <p className="prayer-origin">{oracao.origem}</p>
        <p className="prayer-summary">{oracao.resumo}</p>
        <div className="prayer-guidance">{oracao.orientacao}</div>
      </div>

      <div className="prayer-footer">
        <button
          type="button"
          className="btn-secondary"
          onClick={handleCopiar}
          aria-label={`Copiar texto de ${oracao.titulo}`}
        >
          {copiado ? "✓ Copiado!" : "Copiar Oração"}
        </button>
      </div>
    </article>
  );
}