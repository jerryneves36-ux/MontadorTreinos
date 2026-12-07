# FitForge — Montador e Acompanhamento de Treinos

Aplicação web progressiva (**PWA**, *mobile-first*, Dark Mode) em HTML, CSS e JavaScript puro para montar, editar e acompanhar treinos em casa ou na academia, com funcionamento **100% offline-first** e sem backend.

- **Produção (GitHub Pages):** https://jerryneves36-ux.github.io/MontadorTreinos/

---

## Principais Recursos

- **Gerador de divisões semanais:** sugere divisões (*Full Body*, *AB*, *ABC*, *ABCD*, *ABCDE* ou *ABC 2x*) por local, objetivo, nível e dias ativos.
- **Banco de 56 exercícios + editor manual:** busca, filtros por grupo/local/dificuldade, cadastro de exercícios personalizados e edição de séries, repetições, carga e descanso.
- **Execução e cronômetro:** checklist por série, barra de progresso, cronômetro regressivo com alerta sonoro (Web Audio API) e exportação da ficha para WhatsApp.
- **PWA instalável e backup JSON:** instalável na tela inicial (Android/iOS/Desktop) e com exportação/importação manual de backup (`fitforge-backup-AAAA-MM-DD.json`).

---

## Estrutura de Arquivos

Projeto estático puro, sem etapas de build ou dependências externas:

```text
MontadorTreino/
├── index.html                  # Estrutura semântica, abas, modais (incluindo backup) e metadados PWA
├── style.css                   # Tema escuro responsivo (mobile-first) e variáveis CSS
├── script.js                   # Banco de exercícios, gerador, editor, cronômetro, backup JSON e PWA
├── manifest.webmanifest        # Manifesto PWA (display standalone, caminhos relativos ./ e ícones)
├── sw.js                       # Service Worker offline-first (Cache-First + atualização controlada)
├── icons/
│   ├── favicon.svg             # Ícone vetorial da aba do navegador
│   ├── apple-touch-icon.png    # Ícone para iOS (Tela de Início)
│   ├── icon-192.png            # Ícone PWA 192×192 (purpose: any)
│   ├── icon-512.png            # Ícone PWA 512×512 (purpose: any)
│   ├── icon-maskable-192.png   # Ícone PWA adaptativo 192×192 (purpose: maskable)
│   └── icon-maskable-512.png   # Ícone PWA adaptativo 512×512 (purpose: maskable)
├── .gitignore                  # Arquivos locais/temporários ignorados pelo Git
└── README.md                   # Documentação do projeto
```

---

## Funcionamento Offline-First e Persistência Local

### 1. Cache de arquivos estáticos (`sw.js` + Cache Storage API)
- Na instalação do Service Worker (`install`), todos os ativos listados em `PRECACHE_URLS` são pré-carregados de forma atômica no cache (`CACHE_NAME`), usando `cache: "reload"` para contornar o cache HTTP padrão do GitHub Pages.
- Requisições `GET` da mesma origem são servidas em estratégia **Cache-First** (navegações caem em `./index.html` e ativos estáticos respondem direto do cache, evitando lentidão em redes instáveis).
- Novas versões do `sw.js` não aplicam `skipWaiting()` automaticamente para não interromper um treino em andamento; a interface exibe um banner para o usuário confirmar a atualização (`SKIP_WAITING`), limpando caches antigos na fase `activate`.
- Todos os caminhos em `sw.js` e `manifest.webmanifest` são relativos (`./`), garantindo compatibilidade com subdiretórios do GitHub Pages e `localhost`.

### 2. Dados do usuário no navegador (`localStorage`)
O FitForge armazena todos os dados localmente no navegador via **`localStorage`** (atualmente **não utiliza `IndexedDB`**):

| Chave | Conteúdo salvo |
| :--- | :--- |
| `fitforge_treinos_v1` | Estado completo da aplicação: `config` (local, objetivo, nível, dias ativos), `week` (ficha semanal), `customExercises`, `progress` (séries concluídas por dia/exercício), `settings` (som e descanso automático) e abas/dias selecionados. |
| `fitforge_timer_v1` | Estado temporário do cronômetro regressivo ativo (`totalSeconds` e `endTime`), restaurado caso o app seja recarregado durante o descanso. |

- **Proteção contra limpeza:** ao iniciar e ao instalar o PWA, a aplicação solicita `navigator.storage.persist()` (Persistent Storage API) quando suportado pelo navegador.
- **Portabilidade:** o modal de backup permite exportar e restaurar todo o estado (`fitforge_treinos_v1`) em arquivo `.json`.

---

## Execução Local

Como o Service Worker exige contexto seguro (`https://` ou `http://localhost`), sirva a raiz com um servidor HTTP local (em vez de abrir `file://`):

```bash
git clone https://github.com/jerryneves36-ux/MontadorTreinos.git
cd MontadorTreinos
npx serve .
```

---

## Deploy no GitHub Pages (Lembrete de Cache)

Sempre que alterar `index.html`, `style.css`, `script.js`, `manifest.webmanifest` ou arquivos em `icons/`, **incremente a constante `CACHE_NAME` em `sw.js`** antes do `git push`:

```js
// sw.js
const CACHE_NAME = "fitforge-cache-v1"; // ex.: atualizar para "fitforge-cache-v2"
```

Isso garante que o navegador detecte a nova versão do Service Worker, pré-carregue os arquivos atualizados e descarte o cache antigo após a ativação.
