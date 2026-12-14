/* =========================================================
   PÁGINA INICIAL — PORTAL SÃO MIGUEL ARCANJO
   Caminho: src/pages/HomePage.jsx
   ========================================================= */

import { useState } from "react";
import {
  categoriasOracoes,
  passagensBiblicas,
  oracoesSaoMiguel
} from "../data/oracoesSaoMiguel";
import PrayerCard from "../components/PrayerCard";
import emblemaArcanjo from "../assets/img/emblema-arcanjo.svg";
import coroaAngelical from "../assets/img/coroa-angelical.svg";

export default function HomePage({ onNavigate }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState("todas");

  const oracoesFiltradas =
    categoriaAtiva === "todas"
      ? oracoesSaoMiguel
      : oracoesSaoMiguel.filter((oracao) => oracao.categoria === categoriaAtiva);

  return (
    <main className="page-main">
      {/* Seção Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                marginBottom: "14px",
                flexWrap: "wrap"
              }}
            >
              <img
                src={emblemaArcanjo}
                alt="Emblema litúrgico de São Miguel Arcanjo"
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "14px",
                  border: "1px solid var(--dourado-sacro)",
                  flexShrink: 0
                }}
              />
              <span className="hero-badge" style={{ marginBottom: 0 }}>
                Festa Litúrgica • 29 de Setembro
              </span>
            </div>

            <h1>São Miguel Arcanjo: Fé, Proteção e Fidelidade a Deus</h1>
            <p className="hero-lead">
              <strong>“Quis ut Deus?” (Quem como Deus?)</strong> — Um espaço de
              recolhimento e devoção católica reunindo as principais orações
              dedicadas ao Príncipe da Milícia Celeste, suas referências nas
              Sagradas Escrituras e o envio de intenções pessoais.
            </p>
            <div className="hero-actions">
              <a href="#oracoes" className="btn-gold">
                Ver Orações de São Miguel
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onNavigate("cadastro")}
              >
                Cadastrar Intenção de Oração
              </button>
            </div>
          </div>

          <aside className="scripture-card" aria-labelledby="titulo-escrituras">
            <h2 id="titulo-escrituras">São Miguel nas Sagradas Escrituras</h2>
            <ul className="scripture-list">
              {passagensBiblicas.map((item) => (
                <li key={item.referencia}>
                  <strong>
                    {item.referencia} — {item.titulo}:
                  </strong>{" "}
                  <span>{item.texto}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Seção de Orações com Filtro */}
      <section
        id="oracoes"
        className="container"
        style={{ marginTop: "48px" }}
        aria-labelledby="titulo-oracoes"
      >
        <div
          className="section-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            flexWrap: "wrap"
          }}
        >
          <div>
            <h2 id="titulo-oracoes">Orações e Devoções</h2>
            <p>
              Escolha uma categoria para filtrar as preces ou copie a orientação
              de oração para acompanhar no seu dia a dia.
            </p>
          </div>
          <img
            src={coroaAngelical}
            alt="Símbolo da Coroa Angélica"
            style={{
              width: "76px",
              height: "76px",
              borderRadius: "14px",
              flexShrink: 0
            }}
          />
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filtrar orações">
          {categoriasOracoes.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={categoriaAtiva === cat.id}
              className={`filter-chip ${categoriaAtiva === cat.id ? "active" : ""}`}
              onClick={() => setCategoriaAtiva(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="prayers-grid">
          {oracoesFiltradas.map((oracao) => (
            <PrayerCard key={oracao.id} oracao={oracao} />
          ))}
        </div>
      </section>
    </main>
  );
}