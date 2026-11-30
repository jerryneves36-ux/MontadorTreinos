# 🏋️ FitForge — Montador e Acompanhamento de Treinos

Aplicação web responsiva e moderna (**Mobile-First**, em **Dark Mode**) para montagem, personalização e acompanhamento diário de treinos físicos, tanto **em casa** (calistenia, barra fixa, cadeira/banco e mochila com peso) quanto **na academia** (halteres, barras, polias e máquinas).

🔗 **Acesse online:** [https://jerryneves36-ux.github.io/MontadorTreinos/](https://jerryneves36-ux.github.io/MontadorTreinos/)

---

## 🎯 Objetivo

Facilitar a criação de fichas de treino coerentes e o acompanhamento prático durante a execução, sem depender de cadastros, servidores externos ou frameworks pesados — tudo funciona diretamente no navegador, no celular ou no computador.

---

## ✨ Principais Funcionalidades

- **Gerador Inteligente de Divisões:** monta automaticamente uma divisão semanal coerente (*Full Body*, *AB*, *ABC*, *ABCD*, *ABCDE* ou *ABC 2x*) com base no **local de treino** (*Em Casa* ou *Academia*), **objetivo** (*Hipertrofia*, *Força*, *Resistência* ou *Emagrecimento*), **nível de experiência** (*Iniciante*, *Intermediário* ou *Avançado*) e **dias disponíveis na semana** (treino vs. descanso).
- **Banco Interno com 56 Exercícios:** organizado nos 8 grupos musculares (*Peito, Costas, Ombros, Bíceps, Tríceps, Antebraço, Pernas e Abdômen*), com busca por texto, filtros por grupo/local/dificuldade, tags de ambiente (*Casa* / *Academia*) e dica rápida de execução.
- **Editor Manual Completo:** personalize a ficha gerada ou monte uma do zero — adicione exercícios do banco, cadastre exercícios personalizados, remova, reordene a lista e edite séries, repetições, carga (kg) e tempo de descanso diretamente nos cards.
- **Modo Execução e Cronômetro Regressivo:** acompanhe o treino do dia com checkboxes individuais por série, barra de progresso em tempo real e cronômetro regressivo de descanso integrado (atalhos rápidos de **45s, 60s, 90s e 120s**, início automático opcional ao marcar uma série, além de alerta visual e sonoro ao zerar).
- **Exportação para WhatsApp:** gere o resumo formatado da semana completa ou apenas do dia selecionado, pronto para copiar em um clique ou abrir diretamente no WhatsApp.
- **Persistência Local Automática (`localStorage`):** salva automaticamente configurações, ficha semanal, cargas, exercícios personalizados e progresso das séries no navegador, com opção segura para resetar os dados quando desejar.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estrutura semântica e acessível.
- **CSS3** — Layout responsivo *mobile-first*, variáveis CSS e tema escuro de alto contraste.
- **JavaScript puro (Vanilla JS)** — Sem frameworks ou dependências externas.
- **Web Audio API** — Geração nativa de alerta sonoro ao término do tempo de descanso.
- **LocalStorage API** — Persistência local de todos os dados no navegador.

---

## 📁 Estrutura de Arquivos

```text
MontadorTreinos/
├── index.html   # Estrutura semântica, navegação por abas e modais
├── style.css    # Identidade visual Dark Mode e responsividade mobile-first
├── script.js    # Banco com 56 exercícios, gerador, editor, cronômetro e persistência
├── .gitignore   # Arquivos ignorados pelo controle de versão
└── README.md    # Documentação do projeto
```

---

## 🚀 Como Usar

1. Acesse diretamente pelo GitHub Pages: [https://jerryneves36-ux.github.io/MontadorTreinos/](https://jerryneves36-ux.github.io/MontadorTreinos/)
2. Ou execute localmente clonando o repositório e abrindo o arquivo `index.html` em qualquer navegador moderno:

```bash
git clone https://github.com/jerryneves36-ux/MontadorTreinos.git
cd MontadorTreinos
```
