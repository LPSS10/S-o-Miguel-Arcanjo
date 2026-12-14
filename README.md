# Portal São Miguel Arcanjo

Aplicação web desenvolvida em **React (Vite)**, **HTML5**, **CSS3** e **JavaScript** dedicada à devoção católica a São Miguel Arcanjo, reunindo passagens das Sagradas Escrituras, orações tradicionais filtráveis por categoria e um formulário para cadastro de devotos e intenções de oração.

---

## Funcionalidades

- **Página Inicial (`HomePage`)**:
  - Seção de destaque com o lema *"Quis ut Deus?"* (*Quem como Deus?*) e referência à festa litúrgica de 29 de setembro.
  - Card de referências bíblicas (*Apocalipse 12, 7–9*, *Daniel 10 e 12*, *Judas 1, 9*).
  - Filtro interativo de orações por categoria (*Todas*, *Proteção e Combate*, *Consagração* e *Devoção Diária*).
  - Botão de cópia rápida em cada card de oração (`PrayerCard`) com feedback visual.
- **Página de Cadastro e Intenções (`CadastroPage`)**:
  - Formulário controlado em React para registro de devotos, paróquia/comunidade, motivo da intenção e acompanhamento da novena/quaresma.
  - Exibição imediata das intenções registradas durante a sessão na barra lateral.
- **Identidade Visual Litúrgica**:
  - Paleta baseada em Azul Celeste Profundo (`#0F2544`), Dourado Sacro (`#C89B3C`), Marfim (`#FAF8F5`) e Vinho Litúrgico (`#7A1C24`).
  - Tipografia combinando **Cinzel** (títulos) e **Plus Jakarta Sans** (leitura corrida).

---

## Estrutura de Pastas

```text
sao-miguel-portal/
├── index.html                  # Estrutura HTML base e importação das fontes
├── package.json                # Dependências e scripts do Vite + React
├── README.md                   # Documentação do projeto
└── src/
    ├── main.jsx                # Ponto de entrada do React e carregamento do CSS global
    ├── App.jsx                 # Controle de navegação entre páginas e layout base
    ├── data/
    │   └── oracoesSaoMiguel.js # Base de dados das categorias, passagens e orações
    ├── styles/
    │   ├── variables.css       # Variáveis CSS da paleta litúrgica, fontes e sombras
    │   └── global.css          # Estilos globais, grid responsivo e componentes
    ├── components/
    │   ├── Header.jsx          # Cabeçalho fixo com navegação principal
    │   ├── Footer.jsx          # Rodapé institucional e atalhos
    │   └── PrayerCard.jsx      # Card de oração com ação de copiar texto
    └── pages/
        ├── HomePage.jsx        # Página inicial com hero, escrituras e catálogo
        └── CadastroPage.jsx    # Página de cadastro e mural de intenções