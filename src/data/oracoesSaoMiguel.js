/* =========================================================
   DADOS DAS ORAÇÕES — PORTAL SÃO MIGUEL ARCANJO
   Caminho: src/data/oracoesSaoMiguel.js
   ========================================================= */

export const categoriasOracoes = [
  { id: "todas", label: "Todas" },
  { id: "protecao", label: "Proteção e Combate" },
  { id: "consagracao", label: "Consagração" },
  { id: "devocao", label: "Devoção Diária" }
];

export const passagensBiblicas = [
  {
    referencia: "Apocalipse 12, 7–9",
    titulo: "A batalha celeste",
    resumo:
      "Narração da intervenção de Miguel e seus anjos contra o dragão no céu, simbolizando a vitória definitiva do bem e da fidelidade a Deus."
  },
  {
    referencia: "Daniel 10, 13 e 21; 12, 1",
    titulo: "Príncipe e defensor do povo",
    resumo:
      "Apresenta Miguel como um dos primeiros príncipes celestes que auxilia os mensageiros de Deus e permanece de pé em favor do seu povo."
  },
  {
    referencia: "Judas 1, 9",
    titulo: "Humildade diante do Senhor",
    resumo:
      "Mostra o arcanjo Miguel entregando o juízo ao próprio Senhor, reforçando a postura de obediência e confiança na justiça divina."
  }
];

export const oracoesSaoMiguel = [
  {
    id: "oracao-leao-xiii",
    titulo: "Súplica Tradicional a São Miguel Arcanjo",
    categoria: "protecao",
    origem: "Tradição católica (atribuída ao Papa Leão XIII, 1886)",
    tempoLeitura: "1 min",
    resumo:
      "Invocação clássica pedindo defesa contra as ciladas do mal, auxílio na luta espiritual e refúgio sob a proteção de Deus.",
    orientacao:
      "Costuma ser rezada ao final de missas, terços ou momentos de busca por paz interior e discernimento."
  },
  {
    id: "consagracao-sao-miguel",
    titulo: "Consagração da Família e da Vida a São Miguel",
    categoria: "consagracao",
    origem: "Devoção mariana e angelical católica",
    tempoLeitura: "2 min",
    resumo:
      "Entrega confiante da casa, dos entes queridos e das decisões cotidianas à intercessão do arcanjo, renovando o compromisso com Cristo.",
    orientacao:
      "Indicada para momentos de mudança, início de ciclo ou consagração do lar."
  },
  {
    id: "coroa-angelical-introducao",
    titulo: "Meditação da Coroa (Terço) de São Miguel",
    categoria: "devocao",
    origem: "Tradição da Coroa Angélica (nove coros dos anjos)",
    tempoLeitura: "3 min",
    resumo:
      "Roteiro contemplativo que louva a Deus pelos nove coros angélicos e pede a intercessão de São Miguel e dos demais arcanjos.",
    orientacao:
      "Pode ser rezada diariamente ou durante novenas e trezenas preparatórias à festa litúrgica (29 de setembro)."
  },
  {
    id: "oracao-pela-paz-e-discernimento",
    titulo: "Prece por Paz, Coragem e Retidão",
    categoria: "devocao",
    origem: "Oração devocional para o dia a dia",
    tempoLeitura: "1 min",
    resumo:
      "Pedido de clareza de espírito, mansidão e firmeza para agir segundo a vontade de Deus nas situações difíceis do cotidiano.",
    orientacao:
      "Ideal para iniciar o dia ou fazer um breve exame de consciência antes de dormir."
  }
];