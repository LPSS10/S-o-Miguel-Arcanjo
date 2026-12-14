/* =========================================================
   PÁGINA DE CADASTRO — PORTAL SÃO MIGUEL ARCANJO
   Caminho: src/pages/CadastroPage.jsx
   ========================================================= */

import { useState } from "react";
import cruzSagrada from "../assets/img/cruz-sagrada.svg";

export default function CadastroPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    paroquia: "",
    tipoIntencao: "protecao-familia",
    novena: "sim",
    intencao: ""
  });

  const [enviado, setEnviado] = useState(false);
  const [registros, setRegistros] = useState([]);

  const labelsIntencao = {
    "protecao-familia": "Proteção da família e do lar",
    "saude-paz": "Saúde física, espiritual e paz interior",
    "discernimento-trabalho": "Discernimento, trabalho e decisões",
    "acao-gracas": "Ação de graças por graça alcançada"
  };

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const novoRegistro = {
      id: Date.now(),
      nome: formData.nome.trim(),
      paroquia: formData.paroquia.trim(),
      tipoLabel: labelsIntencao[formData.tipoIntencao],
      intencao: formData.intencao.trim(),
      data: new Date().toLocaleDateString("pt-BR")
    };

    setRegistros((prev) => [novoRegistro, ...prev]);
    setEnviado(true);

    setFormData({
      nome: "",
      email: "",
      paroquia: "",
      tipoIntencao: "protecao-familia",
      novena: "sim",
      intencao: ""
    });
  }

  return (
    <main className="page-main">
      <div className="container">
        <div className="section-header">
          <h1>Cadastro de Devotos e Intenções</h1>
          <p>
            Registre seu nome e suas intenções de oração para acompanhar as
            devoções e novenas dedicadas a São Miguel Arcanjo.
          </p>
        </div>

        <div className="cadastro-layout">
          {/* Formulário Principal */}
          <section className="form-card" aria-labelledby="titulo-form-cadastro">
            <h2 id="titulo-form-cadastro" style={{ marginBottom: "18px" }}>
              Preencha seus dados
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="nome">Nome completo *</label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  placeholder="Ex: João Pedro Almeida"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mail para acompanhamento *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seuemail@exemplo.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="paroquia">Paróquia ou comunidade (opcional)</label>
                <input
                  id="paroquia"
                  name="paroquia"
                  type="text"
                  placeholder="Ex: Paróquia São Miguel Arcanjo"
                  value={formData.paroquia}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="tipoIntencao">Motivo principal da intenção</label>
                <select
                  id="tipoIntencao"
                  name="tipoIntencao"
                  value={formData.tipoIntencao}
                  onChange={handleChange}
                >
                  <option value="protecao-familia">
                    Proteção da família e do lar
                  </option>
                  <option value="saude-paz">
                    Saúde física, espiritual e paz interior
                  </option>
                  <option value="discernimento-trabalho">
                    Discernimento, trabalho e decisões
                  </option>
                  <option value="acao-gracas">
                    Ação de graças por graça alcançada
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="novena">
                  Deseja acompanhar o roteiro da Quaresma / Novena de São Miguel?
                </label>
                <select
                  id="novena"
                  name="novena"
                  value={formData.novena}
                  onChange={handleChange}
                >
                  <option value="sim">Sim, desejo acompanhar os roteiros</option>
                  <option value="nao">Apenas registrar minha intenção</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="intencao">Sua intenção de oração *</label>
                <textarea
                  id="intencao"
                  name="intencao"
                  placeholder="Escreva aqui o pedido ou agradecimento que deseja confiar à intercessão de São Miguel Arcanjo..."
                  value={formData.intencao}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button type="submit" className="btn-primary">
                  Registrar Cadastro e Intenção
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onNavigate("home")}
                >
                  Voltar às Orações
                </button>
              </div>
            </form>

            {enviado && (
              <div className="feedback-box" role="status">
                <strong>Cadastro confirmado!</strong> Sua intenção foi
                registrada com sucesso. Que São Miguel Arcanjo interceda por
                você e por sua família.
              </div>
            )}
          </section>

          {/* Coluna Lateral: Orientações e Mural da Sessão */}
          <aside className="info-card">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "14px"
              }}
            >
              <img
                src={cruzSagrada}
                alt="Cruz litúrgica dourada"
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "12px",
                  flexShrink: 0
                }}
              />
              <h3 style={{ marginBottom: 0 }}>Como viver esta devoção</h3>
            </div>

            <p
              style={{
                color: "var(--texto-secundario)",
                fontSize: "0.95rem",
                marginBottom: "16px"
              }}
            >
              A tradição católica celebra os Arcanjos Miguel, Gabriel e Rafael
              no dia <strong>29 de setembro</strong>, além da tradicional
              Quaresma de São Miguel (de 15 de agosto a 29 de setembro).
            </p>

            <div
              className="prayer-guidance"
              style={{ marginBottom: "22px" }}
            >
              “São Miguel Arcanjo, defendei-nos no combate.” — Invocação
              tradicional da Igreja.
            </div>

            {registros.length > 0 && (
              <div>
                <h4 style={{ marginBottom: "10px" }}>
                  Intenções registradas agora ({registros.length})
                </h4>
                <div style={{ display: "grid", gap: "10px" }}>
                  {registros.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        padding: "12px",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--borda-sutil)",
                        backgroundColor: "var(--marfim-fundo)",
                        fontSize: "0.9rem"
                      }}
                    >
                      <strong>{item.nome}</strong>{" "}
                      <span style={{ color: "var(--texto-secundario)" }}>
                        • {item.data}
                      </span>
                      <div
                        style={{
                          color: "var(--dourado-escuro)",
                          fontWeight: 600,
                          fontSize: "0.82rem",
                          margin: "3px 0"
                        }}
                      >
                        {item.tipoLabel}
                      </div>
                      <p style={{ color: "var(--texto-principal)" }}>
                        {item.intencao}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}