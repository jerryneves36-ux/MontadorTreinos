/* ==========================================================================
   FitForge — Lógica Principal, Banco de Exercícios, Gerador e Cronômetro
   Desenvolvido em JavaScript puro com persistência automática no localStorage
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "fitforge_treinos_v1";
  const TIMER_STORAGE_KEY = "fitforge_timer_v1";

  /* --------------------------------------------------------------------------
     1. BANCO DE EXERCÍCIOS (56 exercícios nos 8 grupos musculares)
     -------------------------------------------------------------------------- */
  const BASE_EXERCISES = [
    // ==================== PEITO (7) ====================
    {
      id: "peito-flexao-tradicional",
      nome: "Flexão de Braço Tradicional",
      grupo: "Peito",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Peso corporal",
      dica: "Mantenha o corpo alinhado, cotovelos a ~45° do tronco e desça até o peito quase tocar o chão."
    },
    {
      id: "peito-flexao-declinada",
      nome: "Flexão Declinada na Cadeira",
      grupo: "Peito",
      local: "Casa",
      nivel: "Intermediário",
      equipamento: "Cadeira/Banco",
      dica: "Apoie os pés na cadeira para enfatizar o peitoral superior e evite deixar a lombar ceder."
    },
    {
      id: "peito-flexao-mochila",
      nome: "Flexão com Mochila Carregada",
      grupo: "Peito",
      local: "Casa",
      nivel: "Avançado",
      equipamento: "Mochila com peso",
      dica: "Ajuste bem as alças da mochila para não balançar e controle a descida em 2 segundos."
    },
    {
      id: "peito-supino-reto-barra",
      nome: "Supino Reto com Barra",
      grupo: "Peito",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Barra e banco",
      dica: "Retraia as escápulas no banco, desça a barra na linha média do peito e empurre de forma explosiva."
    },
    {
      id: "peito-supino-inclinado-halter",
      nome: "Supino Inclinado com Halteres",
      grupo: "Peito",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Halteres e banco",
      dica: "Banco a 30°; desça os halteres alongando bem o peitoral e suba sem bater um no outro."
    },
    {
      id: "peito-crucifixo-polia",
      nome: "Crucifixo na Polia (Crossover)",
      grupo: "Peito",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Polia dupla",
      dica: "Mantenha leve flexão nos cotovelos e contraia o peitoral por 1 segundo ao unir as mãos à frente."
    },
    {
      id: "peito-peck-deck",
      nome: "Peck Deck (Voador Máquina)",
      grupo: "Peito",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Máquina",
      dica: "Ajuste o banco para os punhos ficarem na linha do peito e controle todo o retorno."
    },

    // ==================== COSTAS (7) ====================
    {
      id: "costas-barra-fixa-pronada",
      nome: "Barra Fixa Pronada",
      grupo: "Costas",
      local: "Casa",
      nivel: "Avançado",
      equipamento: "Barra fixa",
      dica: "Puxe pensando em levar os cotovelos para baixo até o queixo ultrapassar a barra sem dar impulsos."
    },
    {
      id: "costas-remada-australiana",
      nome: "Remada Australiana (Sob Mesa/Barra Baixa)",
      grupo: "Costas",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Barra baixa ou mesa firme",
      dica: "Corpo reto dos ombros aos calcanhares; puxe o peito em direção ao apoio espremendo as escápulas."
    },
    {
      id: "costas-remada-unilateral-mochila",
      nome: "Remada Unilateral com Mochila",
      grupo: "Costas",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Mochila e cadeira",
      dica: "Apoie uma mão na cadeira, coluna neutra e puxe a mochila em direção à linha do quadril."
    },
    {
      id: "costas-superman-solo",
      nome: "Extensão Dorsal Superman",
      grupo: "Costas",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Peso corporal",
      dica: "Deitado de bruços, eleve peito e braços simultaneamente segurando 2 segundos no topo."
    },
    {
      id: "costas-puxada-frontal",
      nome: "Puxada Frontal Aberta na Polia",
      grupo: "Costas",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Polia alta",
      dica: "Incline levemente o tronco para trás e puxe a barra em direção à parte superior do peito."
    },
    {
      id: "costas-remada-curvada",
      nome: "Remada Curvada com Barra",
      grupo: "Costas",
      local: "Academia",
      nivel: "Avançado",
      equipamento: "Barra",
      dica: "Mantenha a coluna firme e inclinada a ~45°, puxando a barra próxima às coxas até o umbigo."
    },
    {
      id: "costas-remada-baixa-triangulo",
      nome: "Remada Baixa com Triângulo",
      grupo: "Costas",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Polia baixa",
      dica: "Evite balançar o tronco; estenda bem os braços na volta e puxe o triângulo até o abdômen."
    },

    // ==================== OMBROS (7) ====================
    {
      id: "ombros-flexao-pike",
      nome: "Flexão Pike (Em V Invertido)",
      grupo: "Ombros",
      local: "Casa",
      nivel: "Intermediário",
      equipamento: "Peso corporal",
      dica: "Eleve bem o quadril formando um V e leve o topo da cabeça à frente das mãos ao descer."
    },
    {
      id: "ombros-elevacao-lateral-mochila",
      nome: "Elevação Lateral com Garrafas/Mochila",
      grupo: "Ombros",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Pesos improvisados",
      dica: "Suba os braços até a altura dos ombros com cotovelos levemente flexionados, sem encolher o trapézio."
    },
    {
      id: "ombros-handstand-parede",
      nome: "Flexão Parada de Mão na Parede (Parcial)",
      grupo: "Ombros",
      local: "Casa",
      nivel: "Avançado",
      equipamento: "Parede",
      dica: "Mantenha abdômen travado e desça de forma controlada usando uma almofada como referência."
    },
    {
      id: "ombros-desenvolvimento-halter",
      nome: "Desenvolvimento com Halteres",
      grupo: "Ombros",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Halteres e banco",
      dica: "Empurre os halteres acima da cabeça sem arquear a lombar e desça até a linha das orelhas."
    },
    {
      id: "ombros-elevacao-lateral-halter",
      nome: "Elevação Lateral com Halteres",
      grupo: "Ombros",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Halteres",
      dica: "Inicie o movimento pelo cotovelo e segure a descida devagar para maximizar o estímulo lateral."
    },
    {
      id: "ombros-face-pull",
      nome: "Face Pull na Polia com Corda",
      grupo: "Ombros",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Polia e corda",
      dica: "Puxe a corda em direção à testa abrindo os cotovelos e rotacionando os ombros para fora."
    },
    {
      id: "ombros-desenvolvimento-militar",
      nome: "Desenvolvimento Militar com Barra",
      grupo: "Ombros",
      local: "Academia",
      nivel: "Avançado",
      equipamento: "Barra",
      dica: "Contraia glúteos e abdômen em pé; empurre a barra verticalmente passando próxima ao rosto."
    },

    // ==================== BÍCEPS (7) ====================
    {
      id: "biceps-barra-supinada",
      nome: "Barra Fixa Supinada (Chin-up)",
      grupo: "Bíceps",
      local: "Casa",
      nivel: "Intermediário",
      equipamento: "Barra fixa",
      dica: "Palmas voltadas para você na largura dos ombros; controle a descida completa para recrutar bem o bíceps."
    },
    {
      id: "biceps-rosca-mochila",
      nome: "Rosca Direta com Mochila",
      grupo: "Bíceps",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Mochila com peso",
      dica: "Segure a alça superior mantendo os cotovelos colados ao tronco e sem jogar o corpo para trás."
    },
    {
      id: "biceps-rosca-isometrica-toalha",
      nome: "Rosca Unilateral com Garrafa/Mochila",
      grupo: "Bíceps",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Peso improvisado",
      dica: "Gire o punho para cima durante a subida e faça uma pausa de 1 segundo na contração máxima."
    },
    {
      id: "biceps-rosca-direta-barra",
      nome: "Rosca Direta com Barra W ou Reta",
      grupo: "Bíceps",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Barra",
      dica: "Cotovelos fixos ao lado do corpo; suba até a contração total e desça estendendo quase por completo."
    },
    {
      id: "biceps-rosca-martelo",
      nome: "Rosca Martelo com Halteres",
      grupo: "Bíceps",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Halteres",
      dica: "Mantenha a pegada neutra (polegares para cima) para trabalhar bíceps, braquial e antebraço."
    },
    {
      id: "biceps-rosca-inclinada",
      nome: "Rosca no Banco Inclinado 45°",
      grupo: "Bíceps",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Halteres e banco",
      dica: "Deixe os braços penderem atrás do tronco para enfatizar o alongamento da cabeça longa do bíceps."
    },
    {
      id: "biceps-rosca-polia",
      nome: "Rosca na Polia Baixa",
      grupo: "Bíceps",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Polia baixa",
      dica: "Aproveite a tensão contínua do cabo evitando descansar no ponto mais baixo do movimento."
    },

    // ==================== TRÍCEPS (7) ====================
    {
      id: "triceps-mergulho-banco",
      nome: "Mergulho no Banco / Cadeira",
      grupo: "Tríceps",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Cadeira/Banco",
      dica: "Mantenha as costas rentes ao banco e desça até os cotovelos formarem cerca de 90°."
    },
    {
      id: "triceps-flexao-diamante",
      nome: "Flexão Diamante",
      grupo: "Tríceps",
      local: "Casa",
      nivel: "Intermediário",
      equipamento: "Peso corporal",
      dica: "Aproxime polegares e indicadores sob o peito e empurre mantendo os cotovelos próximos às costelas."
    },
    {
      id: "triceps-frances-mochila",
      nome: "Tríceps Francês com Mochila",
      grupo: "Tríceps",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Mochila com peso",
      dica: "Segure a mochila atrás da cabeça com cotovelos apontando para cima e estenda totalmente os braços."
    },
    {
      id: "triceps-corda-polia",
      nome: "Tríceps Corda na Polia Alta",
      grupo: "Tríceps",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Polia e corda",
      dica: "Trave os cotovelos junto ao tronco e abra as pontas da corda no final da extensão."
    },
    {
      id: "triceps-testa-barra",
      nome: "Tríceps Testa com Barra W",
      grupo: "Tríceps",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Barra W e banco",
      dica: "Desça a barra de forma controlada atrás da linha da testa mantendo os braços levemente inclinados."
    },
    {
      id: "triceps-paralelas",
      nome: "Mergulho nas Paralelas",
      grupo: "Tríceps",
      local: "Academia",
      nivel: "Avançado",
      equipamento: "Paralelas",
      dica: "Mantenha o tronco mais vertical para priorizar o tríceps e evite descer além do conforto do ombro."
    },
    {
      id: "triceps-frances-polia",
      nome: "Tríceps Francês na Polia com Corda",
      grupo: "Tríceps",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Polia e corda",
      dica: "De costas para a polia, incline levemente o corpo e estenda os cotovelos acima da cabeça."
    },

    // ==================== ANTEBRAÇO (7) ====================
    {
      id: "antebraco-suspensao-barra",
      nome: "Suspensão na Barra Fixa (Dead Hang)",
      grupo: "Antebraço",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Barra fixa",
      dica: "Segure firme na barra por 25–45 segundos com escápulas ativas para fortalecer pegada e antebraços."
    },
    {
      id: "antebraco-rosca-punho-mochila",
      nome: "Rosca de Punho com Mochila/Garrafa",
      grupo: "Antebraço",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Mochila ou garrafa",
      dica: "Apoie o antebraço na coxa ou cadeira e faça flexão completa apenas com o punho."
    },
    {
      id: "antebraco-barra-toalha",
      nome: "Pegada com Toalha na Barra Fixa",
      grupo: "Antebraço",
      local: "Casa",
      nivel: "Avançado",
      equipamento: "Barra fixa e toalha",
      dica: "Enrole uma toalha na barra e sustente o peso do corpo apertando com força para ativar os flexores."
    },
    {
      id: "antebraco-rosca-inversa-barra",
      nome: "Rosca Inversa com Barra",
      grupo: "Antebraço",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Barra",
      dica: "Pegada pronada (dorso das mãos para cima); suba controlado focando no braquiorradial."
    },
    {
      id: "antebraco-rosca-punho-banco",
      nome: "Flexão de Punho com Barra no Banco",
      grupo: "Antebraço",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Barra e banco",
      dica: "Deixe os punhos livres na borda do banco, role a barra até os dedos e flexione totalmente para cima."
    },
    {
      id: "antebraco-extensao-punho-halter",
      nome: "Extensão de Punho com Halteres",
      grupo: "Antebraço",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Halteres e banco",
      dica: "Com as palmas voltadas para baixo, eleve o dorso da mão controlando o peso sem pressa."
    },
    {
      id: "antebraco-farmer-walk",
      nome: "Caminhada do Fazendeiro (Farmer's Walk)",
      grupo: "Antebraço",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Halteres pesados",
      dica: "Segure halteres pesados com postura ereta e caminhe passos firmes por 30–40 segundos."
    },

    // ==================== PERNAS (7) ====================
    {
      id: "pernas-agachamento-livre-casa",
      nome: "Agachamento Livre (ou com Mochila)",
      grupo: "Pernas",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Peso corporal ou mochila",
      dica: "Pés na largura dos ombros, joelhos acompanhando a ponta dos pés e descida controlada até paralelo."
    },
    {
      id: "pernas-bulgaro-cadeira",
      nome: "Agachamento Búlgaro na Cadeira",
      grupo: "Pernas",
      local: "Casa",
      nivel: "Intermediário",
      equipamento: "Cadeira/Banco",
      dica: "Apoie o peito do pé atrás na cadeira e desça verticalmente mantendo a força no calcanhar da frente."
    },
    {
      id: "pernas-elevacao-pelvica-unilateral",
      nome: "Elevação Pélvica Unilateral (Ponte)",
      grupo: "Pernas",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Peso corporal",
      dica: "Suba o quadril contraindo fortemente glúteos e posteriores sem hiperestender a lombar."
    },
    {
      id: "pernas-panturrilha-degrau",
      nome: "Elevação de Panturrilha no Degrau",
      grupo: "Pernas",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Degrau ou livro grosso",
      dica: "Alongue bem o calcanhar na descida e faça uma pausa de 1 segundo no ponto mais alto."
    },
    {
      id: "pernas-agachamento-barra",
      nome: "Agachamento Livre com Barra",
      grupo: "Pernas",
      local: "Academia",
      nivel: "Avançado",
      equipamento: "Barra e rack",
      dica: "Respire fundo travando o abdômen antes de descer; mantenha o peito aberto e calcanhares firmes."
    },
    {
      id: "pernas-leg-press",
      nome: "Leg Press 45°",
      grupo: "Pernas",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Máquina Leg Press",
      dica: "Desça até 90° sem tirar a lombar do encosto e nunca trave completamente os joelhos na subida."
    },
    {
      id: "pernas-stiff-halter",
      nome: "Stiff com Halteres ou Barra",
      grupo: "Pernas",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Halteres ou barra",
      dica: "Empurre o quadril para trás com joelhos semi-flexionados e peso sempre rente às pernas."
    },

    // ==================== ABDÔMEN (7) ====================
    {
      id: "abdomen-prancha-isometrica",
      nome: "Prancha Isométrica",
      grupo: "Abdômen",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Peso corporal",
      dica: "Contraia abdômen e glúteos mantendo o corpo em linha reta por 30–60 segundos sem prender a respiração."
    },
    {
      id: "abdomen-bicicleta",
      nome: "Abdominal Bicicleta",
      grupo: "Abdômen",
      local: "Casa",
      nivel: "Iniciante",
      equipamento: "Peso corporal",
      dica: "Gire o tronco levando o ombro (não apenas o cotovelo) em direção ao joelho oposto em ritmo controlado."
    },
    {
      id: "abdomen-elevacao-pernas-barra",
      nome: "Elevação de Pernas na Barra Fixa",
      grupo: "Abdômen",
      local: "Casa",
      nivel: "Avançado",
      equipamento: "Barra fixa",
      dica: "Evite balançar o corpo; enrole a pelve para cima ao elevar joelhos ou pernas estendidas."
    },
    {
      id: "abdomen-infra-solo",
      nome: "Abdominal Infra Deitado",
      grupo: "Abdômen",
      local: "Casa",
      nivel: "Intermediário",
      equipamento: "Peso corporal",
      dica: "Mantenha a lombar pressionada contra o chão durante toda a descida das pernas."
    },
    {
      id: "abdomen-crunch-polia",
      nome: "Abdominal Crunch na Polia Alta",
      grupo: "Abdômen",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Polia e corda",
      dica: "Ajoelhado, flexione a coluna levando as costelas em direção à pelve mantendo o quadril fixo."
    },
    {
      id: "abdomen-maquina",
      nome: "Abdominal na Máquina",
      grupo: "Abdômen",
      local: "Academia",
      nivel: "Iniciante",
      equipamento: "Máquina abdominal",
      dica: "Expire todo o ar durante a contração e retorne devagar mantendo o abdômen tensionado."
    },
    {
      id: "abdomen-pallof-press",
      nome: "Pallof Press na Polia (Anti-Rotação)",
      grupo: "Abdômen",
      local: "Academia",
      nivel: "Intermediário",
      equipamento: "Polia média",
      dica: "De lado para a polia, estenda os braços à frente resistindo à rotação do tronco por 2 segundos."
    }
  ];

  const DAYS_META = [
    { key: "seg", short: "Seg", name: "Segunda-feira" },
    { key: "ter", short: "Ter", name: "Terça-feira" },
    { key: "qua", short: "Qua", name: "Quarta-feira" },
    { key: "qui", short: "Qui", name: "Quinta-feira" },
    { key: "sex", short: "Sex", name: "Sexta-feira" },
    { key: "sab", short: "Sáb", name: "Sábado" },
    { key: "dom", short: "Dom", name: "Domingo" }
  ];

  const OBJECTIVE_PARAMS = {
    Hipertrofia: { reps: "8-12", repsAbs: "15-20", descanso: 75, seriesMod: 0 },
    Força: { reps: "4-6", repsAbs: "10-12", descanso: 120, seriesMod: 1 },
    Resistência: { reps: "15-20", repsAbs: "20-25", descanso: 45, seriesMod: 0 },
    Emagrecimento: { reps: "12-15", repsAbs: "20", descanso: 50, seriesMod: 0 }
  };

  const LEVEL_PARAMS = {
    Iniciante: { baseSeries: 3, maxExercisesPerDay: 5, allowedLevels: ["Iniciante", "Intermediário"] },
    Intermediário: { baseSeries: 3, maxExercisesPerDay: 6, allowedLevels: ["Iniciante", "Intermediário", "Avançado"] },
    Avançado: { baseSeries: 4, maxExercisesPerDay: 7, allowedLevels: ["Iniciante", "Intermediário", "Avançado"] }
  };

  /* --------------------------------------------------------------------------
     2. ESTADO DA APLICAÇÃO E PERSISTÊNCIA (localStorage)
     -------------------------------------------------------------------------- */
  let state = null;

  function createEmptyWeek() {
    const week = {};
    DAYS_META.forEach((d) => {
      week[d.key] = {
        active: false,
        title: "Descanso",
        exercises: []
      };
    });
    return week;
  }

  function createDefaultState() {
    const defaultState = {
      activeTab: "montar",
      selectedFichaDay: "seg",
      selectedExecDay: "seg",
      config: {
        local: "Academia",
        objetivo: "Hipertrofia",
        nivel: "Intermediário",
        activeDays: ["seg", "ter", "qui", "sex"]
      },
      customExercises: [],
      week: createEmptyWeek(),
      progress: {}, // { [dayKey]: { [instanceId]: [bool, bool, ...] } }
      settings: {
        soundEnabled: true,
        autoRest: true
      }
    };

    // Gera uma sugestão inicial coerente para o app nunca abrir vazio na ficha
    applyGeneratedPlan(defaultState, false);
    return defaultState;
  }

  function normalizeStateObject(parsed) {
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Formato de estado inválido.");
    }
    const fallback = createDefaultState();
    const hasValidWeek = parsed.week && typeof parsed.week === "object" && !Array.isArray(parsed.week);

    return {
      ...fallback,
      ...parsed,
      config: { ...fallback.config, ...(parsed.config && typeof parsed.config === "object" ? parsed.config : {}) },
      settings: { ...fallback.settings, ...(parsed.settings && typeof parsed.settings === "object" ? parsed.settings : {}) },
      customExercises: Array.isArray(parsed.customExercises) ? parsed.customExercises : [],
      week: hasValidWeek ? { ...createEmptyWeek(), ...parsed.week } : fallback.week,
      progress: parsed.progress && typeof parsed.progress === "object" && !Array.isArray(parsed.progress)
        ? parsed.progress
        : {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return normalizeStateObject(parsed);
    } catch (err) {
      console.warn("Não foi possível ler o localStorage, usando padrão:", err);
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Erro ao salvar no localStorage:", err);
    }
  }

  function getAllExercises(targetState = state) {
    const customs = targetState && Array.isArray(targetState.customExercises)
      ? targetState.customExercises
      : [];
    return [...customs, ...BASE_EXERCISES];
  }

  function uid(prefix = "ex") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  /* --------------------------------------------------------------------------
     3. MOTOR DO GERADOR INTELIGENTE DE TREINOS
     -------------------------------------------------------------------------- */

  function getDivisionBlueprint(daysCount) {
    if (daysCount <= 1) {
      return {
        label: "Full Body (Corpo Todo)",
        splits: [
          {
            title: "Treino A — Corpo Todo (Full Body)",
            slots: [
              { grupo: "Pernas", qtd: 2 },
              { grupo: "Peito", qtd: 1 },
              { grupo: "Costas", qtd: 1 },
              { grupo: "Ombros", qtd: 1 },
              { grupo: "Abdômen", qtd: 1 }
            ]
          }
        ]
      };
    }

    if (daysCount === 2) {
      return {
        label: "AB (Superiores / Inferiores)",
        splits: [
          {
            title: "Treino A — Superiores Completo",
            slots: [
              { grupo: "Peito", qtd: 2 },
              { grupo: "Costas", qtd: 2 },
              { grupo: "Ombros", qtd: 1 },
              { grupo: "Bíceps", qtd: 1 },
              { grupo: "Tríceps", qtd: 1 }
            ]
          },
          {
            title: "Treino B — Pernas, Antebraço e Abdômen",
            slots: [
              { grupo: "Pernas", qtd: 3 },
              { grupo: "Antebraço", qtd: 1 },
              { grupo: "Abdômen", qtd: 2 }
            ]
          }
        ]
      };
    }

    if (daysCount === 3) {
      return {
        label: "ABC (Push / Pull / Legs)",
        splits: [
          {
            title: "Treino A — Peito, Ombros e Tríceps",
            slots: [
              { grupo: "Peito", qtd: 2 },
              { grupo: "Ombros", qtd: 2 },
              { grupo: "Tríceps", qtd: 2 }
            ]
          },
          {
            title: "Treino B — Costas, Bíceps e Antebraço",
            slots: [
              { grupo: "Costas", qtd: 2 },
              { grupo: "Bíceps", qtd: 2 },
              { grupo: "Antebraço", qtd: 1 },
              { grupo: "Abdômen", qtd: 1 }
            ]
          },
          {
            title: "Treino C — Pernas e Abdômen",
            slots: [
              { grupo: "Pernas", qtd: 4 },
              { grupo: "Abdômen", qtd: 2 }
            ]
          }
        ]
      };
    }

    if (daysCount === 4) {
      return {
        label: "ABCD (Divisão Intermediária)",
        splits: [
          {
            title: "Treino A — Peito e Tríceps",
            slots: [
              { grupo: "Peito", qtd: 3 },
              { grupo: "Tríceps", qtd: 2 },
              { grupo: "Abdômen", qtd: 1 }
            ]
          },
          {
            title: "Treino B — Costas, Bíceps e Antebraço",
            slots: [
              { grupo: "Costas", qtd: 3 },
              { grupo: "Bíceps", qtd: 2 },
              { grupo: "Antebraço", qtd: 1 }
            ]
          },
          {
            title: "Treino C — Pernas Completo",
            slots: [
              { grupo: "Pernas", qtd: 4 },
              { grupo: "Abdômen", qtd: 2 }
            ]
          },
          {
            title: "Treino D — Ombros, Braços e Core",
            slots: [
              { grupo: "Ombros", qtd: 3 },
              { grupo: "Bíceps", qtd: 1 },
              { grupo: "Tríceps", qtd: 1 },
              { grupo: "Antebraço", qtd: 1 }
            ]
          }
        ]
      };
    }

    if (daysCount === 5) {
      return {
        label: "ABCDE (Um foco por dia)",
        splits: [
          {
            title: "Treino A — Peito e Abdômen",
            slots: [
              { grupo: "Peito", qtd: 3 },
              { grupo: "Abdômen", qtd: 2 }
            ]
          },
          {
            title: "Treino B — Costas e Antebraço",
            slots: [
              { grupo: "Costas", qtd: 3 },
              { grupo: "Antebraço", qtd: 2 }
            ]
          },
          {
            title: "Treino C — Pernas Completo",
            slots: [
              { grupo: "Pernas", qtd: 4 },
              { grupo: "Abdômen", qtd: 1 }
            ]
          },
          {
            title: "Treino D — Ombros e Core",
            slots: [
              { grupo: "Ombros", qtd: 3 },
              { grupo: "Abdômen", qtd: 2 }
            ]
          },
          {
            title: "Treino E — Bíceps, Tríceps e Antebraço",
            slots: [
              { grupo: "Bíceps", qtd: 2 },
              { grupo: "Tríceps", qtd: 2 },
              { grupo: "Antebraço", qtd: 1 }
            ]
          }
        ]
      };
    }

    // 6 ou 7 dias: ABC 2x
    return {
      label: daysCount === 6 ? "ABC 2x (Alta Frequência)" : "ABC 2x + Core/Mobilidade",
      splits: [
        {
          title: "Treino A1 — Peito, Ombros e Tríceps",
          slots: [
            { grupo: "Peito", qtd: 2 },
            { grupo: "Ombros", qtd: 2 },
            { grupo: "Tríceps", qtd: 2 }
          ]
        },
        {
          title: "Treino B1 — Costas, Bíceps e Antebraço",
          slots: [
            { grupo: "Costas", qtd: 2 },
            { grupo: "Bíceps", qtd: 2 },
            { grupo: "Antebraço", qtd: 1 }
          ]
        },
        {
          title: "Treino C1 — Pernas e Abdômen",
          slots: [
            { grupo: "Pernas", qtd: 3 },
            { grupo: "Abdômen", qtd: 2 }
          ]
        },
        {
          title: "Treino A2 — Peito, Ombros e Tríceps",
          slots: [
            { grupo: "Peito", qtd: 2 },
            { grupo: "Ombros", qtd: 2 },
            { grupo: "Tríceps", qtd: 2 }
          ]
        },
        {
          title: "Treino B2 — Costas, Bíceps e Antebraço",
          slots: [
            { grupo: "Costas", qtd: 2 },
            { grupo: "Bíceps", qtd: 2 },
            { grupo: "Antebraço", qtd: 1 }
          ]
        },
        {
          title: "Treino C2 — Pernas e Abdômen",
          slots: [
            { grupo: "Pernas", qtd: 3 },
            { grupo: "Abdômen", qtd: 2 }
          ]
        },
        {
          title: "Treino Extra — Core e Condicionamento",
          slots: [
            { grupo: "Abdômen", qtd: 3 },
            { grupo: "Antebraço", qtd: 1 },
            { grupo: "Pernas", qtd: 1 }
          ]
        }
      ]
    };
  }

  function pickExercisesForGroup(grupo, local, nivel, count, usedIdsInWeek, targetState = state) {
    const levelPref = LEVEL_PARAMS[nivel];
    const all = getAllExercises(targetState).filter((ex) => ex.grupo === grupo && ex.local === local);

    // Ordena priorizando nível compatível e exercícios ainda não usados na semana
    const ranked = [...all].sort((a, b) => {
      const aUsed = usedIdsInWeek.has(a.id) ? 1 : 0;
      const bUsed = usedIdsInWeek.has(b.id) ? 1 : 0;
      if (aUsed !== bUsed) return aUsed - bUsed;

      const aExact = a.nivel === nivel ? 0 : levelPref.allowedLevels.includes(a.nivel) ? 1 : 2;
      const bExact = b.nivel === nivel ? 0 : levelPref.allowedLevels.includes(b.nivel) ? 1 : 2;
      return aExact - bExact;
    });

    const chosen = ranked.slice(0, count);
    chosen.forEach((ex) => usedIdsInWeek.add(ex.id));
    return chosen;
  }

  function createWorkoutInstance(exercise, objetivo, nivel) {
    const obj = OBJECTIVE_PARAMS[objetivo] || OBJECTIVE_PARAMS.Hipertrofia;
    const lvl = LEVEL_PARAMS[nivel] || LEVEL_PARAMS.Intermediário;
    const series = Math.min(5, Math.max(2, lvl.baseSeries + obj.seriesMod));
    const isIsometric = /prancha|suspensão|pegada|farmer/i.test(exercise.nome);

    return {
      instanceId: uid("item"),
      exerciseId: exercise.id,
      nome: exercise.nome,
      grupo: exercise.grupo,
      local: exercise.local,
      nivel: exercise.nivel,
      equipamento: exercise.equipamento || "",
      dica: exercise.dica || "",
      custom: Boolean(exercise.custom),
      series,
      reps: isIsometric ? "30-45s" : exercise.grupo === "Abdômen" ? obj.repsAbs : obj.reps,
      carga: exercise.local === "Academia" ? 10 : 0,
      descanso: obj.descanso
    };
  }

  function applyGeneratedPlan(targetState, clearProgress = true) {
    const { local, objetivo, nivel, activeDays } = targetState.config;
    const orderedActiveDays = DAYS_META.map((d) => d.key).filter((k) => activeDays.includes(k));
    const blueprint = getDivisionBlueprint(orderedActiveDays.length);
    const maxEx = LEVEL_PARAMS[nivel].maxExercisesPerDay;

    const newWeek = createEmptyWeek();
    const usedIdsInWeek = new Set();

    orderedActiveDays.forEach((dayKey, index) => {
      const split = blueprint.splits[index % blueprint.splits.length];
      const exercises = [];

      split.slots.forEach((slot) => {
        if (exercises.length >= maxEx) return;
        const remaining = maxEx - exercises.length;
        const qty = Math.min(slot.qtd, remaining);
        const picked = pickExercisesForGroup(slot.grupo, local, nivel, qty, usedIdsInWeek, targetState);
        picked.forEach((ex) => {
          exercises.push(createWorkoutInstance(ex, objetivo, nivel));
        });
      });

      newWeek[dayKey] = {
        active: true,
        title: split.title,
        exercises
      };
    });

    targetState.week = newWeek;
    if (clearProgress) {
      targetState.progress = {};
    }

    if (orderedActiveDays.length > 0) {
      targetState.selectedFichaDay = orderedActiveDays[0];
      targetState.selectedExecDay = orderedActiveDays[0];
    }
  }

  /* --------------------------------------------------------------------------
     4. REFERÊNCIAS DO DOM
     -------------------------------------------------------------------------- */
  const els = {
    headerSummary: document.getElementById("headerSummary"),
    navTabs: document.querySelectorAll(".nav-tab"),
    tabPanels: document.querySelectorAll(".tab-panel"),

    // Gerador
    configLocal: document.getElementById("configLocal"),
    configObjetivo: document.getElementById("configObjetivo"),
    configNivel: document.getElementById("configNivel"),
    configDias: document.getElementById("configDias"),
    presetDayBtns: document.querySelectorAll("[data-preset-days]"),
    divisionPreview: document.getElementById("divisionPreview"),
    btnGenerateWorkout: document.getElementById("btnGenerateWorkout"),
    btnStartFromScratch: document.getElementById("btnStartFromScratch"),

    // Ficha Semanal
    fichaSubtitle: document.getElementById("fichaSubtitle"),
    fichaDayTabs: document.getElementById("fichaDayTabs"),
    inputDayTitle: document.getElementById("inputDayTitle"),
    toggleDayActive: document.getElementById("toggleDayActive"),
    toggleDayActiveLabel: document.getElementById("toggleDayActiveLabel"),
    fichaDayStats: document.getElementById("fichaDayStats"),
    fichaExerciseList: document.getElementById("fichaExerciseList"),
    btnOpenBankModal: document.getElementById("btnOpenBankModal"),
    btnOpenCustomModal: document.getElementById("btnOpenCustomModal"),
    btnQuickExportFicha: document.getElementById("btnQuickExportFicha"),

    // Execução & Cronômetro
    timerCard: document.getElementById("timerCard"),
    timerDisplay: document.getElementById("timerDisplay"),
    timerStatus: document.getElementById("timerStatus"),
    timerProgressBar: document.getElementById("timerProgressBar"),
    timerAlertBanner: document.getElementById("timerAlertBanner"),
    btnDismissTimerAlert: document.getElementById("btnDismissTimerAlert"),
    timerPresetBtns: document.querySelectorAll(".preset-time-btn"),
    btnTimerToggle: document.getElementById("btnTimerToggle"),
    btnTimerMinus: document.getElementById("btnTimerMinus"),
    btnTimerPlus: document.getElementById("btnTimerPlus"),
    btnTimerReset: document.getElementById("btnTimerReset"),
    btnTimerSound: document.getElementById("btnTimerSound"),
    chkAutoRest: document.getElementById("chkAutoRest"),
    execDayTabs: document.getElementById("execDayTabs"),
    execDayTitle: document.getElementById("execDayTitle"),
    execProgressText: document.getElementById("execProgressText"),
    execProgressPercent: document.getElementById("execProgressPercent"),
    execProgressBar: document.getElementById("execProgressBar"),
    btnResetDayProgress: document.getElementById("btnResetDayProgress"),
    execExerciseList: document.getElementById("execExerciseList"),

    // Modais
    modalBank: document.getElementById("modalBank"),
    bankSearchInput: document.getElementById("bankSearchInput"),
    bankFilterGrupo: document.getElementById("bankFilterGrupo"),
    bankFilterLocal: document.getElementById("bankFilterLocal"),
    bankFilterNivel: document.getElementById("bankFilterNivel"),
    bankCountText: document.getElementById("bankCountText"),
    bankList: document.getElementById("bankList"),

    modalCustom: document.getElementById("modalCustom"),
    customExerciseForm: document.getElementById("customExerciseForm"),

    modalExport: document.getElementById("modalExport"),
    exportScopeToggle: document.getElementById("exportScopeToggle"),
    exportTextarea: document.getElementById("exportTextarea"),
    btnCopyWhatsapp: document.getElementById("btnCopyWhatsapp"),
    btnOpenWhatsappLink: document.getElementById("btnOpenWhatsappLink"),

    modalReset: document.getElementById("modalReset"),
    btnInstallPwa: document.getElementById("btnInstallPwa"),
    btnOpenBackup: document.getElementById("btnOpenBackup"),
    modalBackup: document.getElementById("modalBackup"),
    backupStorageStatus: document.getElementById("backupStorageStatus"),
    btnExportBackupJson: document.getElementById("btnExportBackupJson"),
    btnTriggerImportJson: document.getElementById("btnTriggerImportJson"),
    inputImportBackupJson: document.getElementById("inputImportBackupJson"),
    pwaUpdateBanner: document.getElementById("pwaUpdateBanner"),
    btnApplyPwaUpdate: document.getElementById("btnApplyPwaUpdate"),
    btnDismissPwaUpdate: document.getElementById("btnDismissPwaUpdate"),
    btnOpenExport: document.getElementById("btnOpenExport"),
    btnOpenReset: document.getElementById("btnOpenReset"),
    btnConfirmReset: document.getElementById("btnConfirmReset"),

    toastContainer: document.getElementById("toastContainer")
  };

  /* --------------------------------------------------------------------------
     5. UTILITÁRIOS DE INTERFACE (TOAST, MODAIS, ESCAPE HTML)
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2400);
  }

  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
    const anyOpen = document.querySelector(".modal-overlay:not(.hidden)");
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  /* --------------------------------------------------------------------------
     6. RENDERIZAÇÃO: NAVEGAÇÃO E ABA MONTAR TREINO
     -------------------------------------------------------------------------- */
  function setActiveTab(tabName) {
    state.activeTab = tabName;
    saveState();

    els.navTabs.forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    els.tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });

    if (tabName === "ficha") renderFichaTab();
    if (tabName === "execucao") renderExecucaoTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHeader() {
    const activeCount = Object.values(state.week).filter((d) => d.active).length;
    els.headerSummary.textContent = `${state.config.local} • ${state.config.objetivo} • ${activeCount}d/sem`;
  }

  function renderConfigTab() {
    // Local
    els.configLocal.querySelectorAll(".select-card").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.value === state.config.local);
    });

    // Objetivo
    els.configObjetivo.querySelectorAll(".select-card").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.value === state.config.objetivo);
    });

    // Nível
    els.configNivel.querySelectorAll(".segment-btn").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.value === state.config.nivel);
    });

    // Botões dos 7 dias
    els.configDias.innerHTML = DAYS_META.map((day) => {
      const isActive = state.config.activeDays.includes(day.key);
      return `
        <button type="button" class="weekday-btn ${isActive ? "active" : ""}" data-day-key="${day.key}" aria-pressed="${isActive}">
          <strong>${day.short}</strong>
          <span>${isActive ? "Treino" : "Desc."}</span>
        </button>
      `;
    }).join("");

    // Destaque nos atalhos de dias
    const count = state.config.activeDays.length;
    els.presetDayBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.presetDays) === count);
    });

    // Prévia da divisão sugerida
    if (count === 0) {
      els.divisionPreview.innerHTML = `<span>Selecione pelo menos <strong>1 dia</strong> para gerar uma divisão.</span>`;
    } else {
      const bp = getDivisionBlueprint(count);
      els.divisionPreview.innerHTML = `
        <span><strong>${count} ${count === 1 ? "dia" : "dias"}</strong> de treino na semana</span>
        <span>Divisão sugerida: <strong>${bp.label}</strong></span>
      `;
    }
  }

  /* --------------------------------------------------------------------------
     7. RENDERIZAÇÃO: ABA MINHA FICHA SEMANAL (EDITOR MANUAL)
     -------------------------------------------------------------------------- */
  function renderDayStrip(containerEl, selectedDayKey, onClickAttr) {
    containerEl.innerHTML = DAYS_META.map((day) => {
      const data = state.week[day.key];
      const isSelected = day.key === selectedDayKey;
      const label = data.active ? `${data.exercises.length} exerc.` : "Descanso";
      return `
        <button type="button" class="day-pill ${data.active ? "has-workout" : ""} ${isSelected ? "selected" : ""}" ${onClickAttr}="${day.key}" role="tab" aria-selected="${isSelected}">
          <strong>${day.short}</strong>
          <span>${label}</span>
        </button>
      `;
    }).join("");
  }

  function renderFichaTab() {
    renderHeader();
    renderDayStrip(els.fichaDayTabs, state.selectedFichaDay, "data-ficha-day");

    const dayKey = state.selectedFichaDay;
    const dayMeta = DAYS_META.find((d) => d.key === dayKey);
    const dayData = state.week[dayKey];

    els.fichaSubtitle.textContent = `${dayMeta.name} • Edite exercícios, séries, cargas e ordem`;
    els.inputDayTitle.value = dayData.title;
    els.toggleDayActive.checked = dayData.active;
    els.toggleDayActiveLabel.textContent = dayData.active ? "Treino" : "Descanso";

    // Estatísticas do dia
    const totalExercises = dayData.exercises.length;
    const totalSeries = dayData.exercises.reduce((acc, ex) => acc + (Number(ex.series) || 0), 0);
    const estimatedMin = Math.round(totalSeries * 2.2);

    els.fichaDayStats.innerHTML = dayData.active
      ? `
        <span class="stat-chip"><strong>${totalExercises}</strong> exercícios</span>
        <span class="stat-chip"><strong>${totalSeries}</strong> séries totais</span>
        <span class="stat-chip">~<strong>${estimatedMin} min</strong> estimados</span>
      `
      : `<span class="stat-chip">Dia marcado como <strong>Descanso ativo / recuperação</strong></span>`;

    // Lista de exercícios
    if (!dayData.active) {
      els.fichaExerciseList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🧘</div>
          <h3>${dayMeta.name} é dia de descanso</h3>
          <p>O descanso é essencial para a recuperação muscular. Se quiser treinar neste dia, ative a chave "Treino" acima ou adicione um exercício.</p>
        </div>
      `;
      return;
    }

    if (dayData.exercises.length === 0) {
      els.fichaExerciseList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📋</div>
          <h3>Nenhum exercício neste dia</h3>
          <p>Adicione exercícios do banco com mais de 50 opções ou crie o seu exercício personalizado.</p>
        </div>
      `;
      return;
    }

    els.fichaExerciseList.innerHTML = dayData.exercises
      .map((ex, idx) => {
        const localClass = ex.local === "Casa" ? "tag-casa" : "tag-academia";
        return `
          <article class="exercise-card" data-instance-id="${ex.instanceId}">
            <div class="exercise-card-header">
              <div class="exercise-title-block">
                <div class="exercise-order-title">
                  <span class="order-badge">${idx + 1}</span>
                  <h4 class="exercise-name">${escapeHtml(ex.nome)}</h4>
                </div>
                <div class="tags-row">
                  <span class="tag tag-grupo">${escapeHtml(ex.grupo)}</span>
                  <span class="tag ${localClass}">${escapeHtml(ex.local)}</span>
                  <span class="tag tag-nivel">${escapeHtml(ex.nivel)}</span>
                  ${ex.custom ? `<span class="tag tag-custom">Personalizado</span>` : ""}
                </div>
              </div>

              <div class="exercise-actions">
                <button type="button" class="mini-action-btn" data-move="up" data-index="${idx}" ${idx === 0 ? "disabled" : ""} title="Mover para cima" aria-label="Mover para cima">↑</button>
                <button type="button" class="mini-action-btn" data-move="down" data-index="${idx}" ${idx === dayData.exercises.length - 1 ? "disabled" : ""} title="Mover para baixo" aria-label="Mover para baixo">↓</button>
                <button type="button" class="mini-action-btn delete" data-remove-index="${idx}" title="Remover exercício" aria-label="Remover exercício">✕</button>
              </div>
            </div>

            ${
              ex.dica
                ? `<div class="exercise-tip"><strong>Dica:</strong> ${escapeHtml(ex.dica)}</div>`
                : ""
            }

            <div class="exercise-fields-grid">
              <div class="inline-field">
                <label>Séries</label>
                <input type="number" min="1" max="12" value="${Number(ex.series) || 3}" data-edit-field="series" data-index="${idx}" />
              </div>
              <div class="inline-field">
                <label>Repetições</label>
                <input type="text" value="${escapeHtml(ex.reps)}" data-edit-field="reps" data-index="${idx}" />
              </div>
              <div class="inline-field">
                <label>Carga (kg)</label>
                <input type="number" min="0" step="0.5" value="${Number(ex.carga) || 0}" data-edit-field="carga" data-index="${idx}" />
              </div>
              <div class="inline-field">
                <label>Descanso (s)</label>
                <input type="number" min="15" max="300" step="5" value="${Number(ex.descanso) || 60}" data-edit-field="descanso" data-index="${idx}" />
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     8. RENDERIZAÇÃO: ABA CRONÔMETRO / EXECUÇÃO
     -------------------------------------------------------------------------- */
  function getSetProgressArray(dayKey, instanceId, numSets) {
    if (!state.progress[dayKey]) state.progress[dayKey] = {};
    const current = Array.isArray(state.progress[dayKey][instanceId])
      ? state.progress[dayKey][instanceId]
      : [];

    const normalized = [];
    for (let i = 0; i < numSets; i++) {
      normalized.push(Boolean(current[i]));
    }
    state.progress[dayKey][instanceId] = normalized;
    return normalized;
  }

  function renderExecucaoTab() {
    renderDayStrip(els.execDayTabs, state.selectedExecDay, "data-exec-day");

    const dayKey = state.selectedExecDay;
    const dayMeta = DAYS_META.find((d) => d.key === dayKey);
    const dayData = state.week[dayKey];

    els.execDayTitle.textContent = `${dayMeta.name} — ${dayData.title}`;
    els.chkAutoRest.checked = Boolean(state.settings.autoRest);
    updateSoundButtonUI();

    if (!dayData.active || dayData.exercises.length === 0) {
      els.execProgressText.textContent = "Sem séries programadas para este dia";
      els.execProgressPercent.textContent = "0%";
      els.execProgressBar.style.width = "0%";
      els.execExerciseList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">😴</div>
          <h3>${dayMeta.name} está sem exercícios</h3>
          <p>Escolha outro dia acima para treinar agora ou monte o treino deste dia na aba "Minha Ficha Semanal".</p>
        </div>
      `;
      return;
    }

    let totalSets = 0;
    let doneSets = 0;

    const cardsHtml = dayData.exercises
      .map((ex, idx) => {
        const numSets = Math.max(1, Math.min(12, Number(ex.series) || 3));
        const checks = getSetProgressArray(dayKey, ex.instanceId, numSets);
        totalSets += numSets;
        const exDone = checks.filter(Boolean).length;
        doneSets += exDone;
        const allDone = exDone === numSets;
        const localClass = ex.local === "Casa" ? "tag-casa" : "tag-academia";

        const checkboxesHtml = checks
          .map(
            (isChecked, setIdx) => `
            <label class="set-check-item ${isChecked ? "checked" : ""}">
              <input type="checkbox" ${isChecked ? "checked" : ""} data-exec-check="${ex.instanceId}" data-set-idx="${setIdx}" data-rest="${Number(ex.descanso) || 60}" />
              <span>Série ${setIdx + 1}</span>
            </label>
          `
          )
          .join("");

        return `
          <article class="exercise-card ${allDone ? "completed-card" : ""}">
            <div class="exercise-card-header">
              <div class="exercise-title-block">
                <div class="exercise-order-title">
                  <span class="order-badge">${allDone ? "✓" : idx + 1}</span>
                  <h4 class="exercise-name">${escapeHtml(ex.nome)}</h4>
                </div>
                <div class="tags-row">
                  <span class="tag tag-grupo">${escapeHtml(ex.grupo)}</span>
                  <span class="tag ${localClass}">${escapeHtml(ex.local)}</span>
                </div>
              </div>
              <button type="button" class="rest-quick-btn" data-start-rest="${Number(ex.descanso) || 60}">
                ⏱ ${Number(ex.descanso) || 60}s
              </button>
            </div>

            <div class="exec-meta-bar">
              <div class="exec-meta-items">
                <span>Meta: <strong>${numSets} × ${escapeHtml(ex.reps)}</strong></span>
                <label class="exec-load-inline">
                  <span>Carga:</span>
                  <input type="number" class="exec-load-input" min="0" step="0.5" value="${Number(ex.carga) || 0}" data-exec-load-index="${idx}" />
                  <span>kg</span>
                </label>
              </div>
            </div>

            ${
              ex.dica
                ? `<div class="exercise-tip"><strong>Dica:</strong> ${escapeHtml(ex.dica)}</div>`
                : ""
            }

            <div class="sets-checkbox-grid">
              ${checkboxesHtml}
            </div>
          </article>
        `;
      })
      .join("");

    const percent = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
    els.execProgressText.textContent = `${doneSets} de ${totalSets} séries concluídas`;
    els.execProgressPercent.textContent = `${percent}%`;
    els.execProgressBar.style.width = `${percent}%`;
    els.execExerciseList.innerHTML = cardsHtml;
  }

  /* --------------------------------------------------------------------------
     9. CRONÔMETRO REGRESSIVO RESILIENTE + WEB AUDIO API + SCREEN WAKE LOCK
     -------------------------------------------------------------------------- */
  const timer = {
    totalSeconds: 60,
    remainingSeconds: 60,
    running: false,
    endTime: null,
    intervalId: null,
    audioCtx: null,
    wakeLock: null
  };

  function formatTime(sec) {
    const safe = Math.max(0, Math.floor(sec));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function persistTimerState() {
    try {
      if (timer.running && timer.endTime) {
        localStorage.setItem(
          TIMER_STORAGE_KEY,
          JSON.stringify({
            totalSeconds: timer.totalSeconds,
            endTime: timer.endTime
          })
        );
      } else {
        localStorage.removeItem(TIMER_STORAGE_KEY);
      }
    } catch (_) {
      // Ignora falhas de persistência temporária do cronômetro
    }
  }

  function configureAudioSession() {
    // No Safari iOS 16.4+, "transient" faz ducking leve na música (Spotify/Apple Music) sem pausá-la
    if ("audioSession" in navigator) {
      try {
        navigator.audioSession.type = "transient";
      } catch (_) {
        // Ignora caso o navegador não suporte o valor
      }
    }
  }

  async function unlockAudioContext() {
    configureAudioSession();
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;

      if (!timer.audioCtx || timer.audioCtx.state === "closed") {
        timer.audioCtx = new AudioContextClass();
      }

      // Trata tanto "suspended" quanto "interrupted" (específico do iOS/WebKit após bloqueio de tela)
      if (timer.audioCtx.state === "suspended" || timer.audioCtx.state === "interrupted") {
        try {
          await timer.audioCtx.resume();
        } catch (_) {
          // Recria contexto caso tenha ficado travado em "interrupted" no iOS
          timer.audioCtx = new AudioContextClass();
          await timer.audioCtx.resume().catch(() => {});
        }
      }
      return timer.audioCtx;
    } catch (_) {
      return null;
    }
  }

  async function acquireWakeLock() {
    if (!("wakeLock" in navigator) || timer.wakeLock) return;
    try {
      timer.wakeLock = await navigator.wakeLock.request("screen");
      timer.wakeLock.addEventListener("release", () => {
        timer.wakeLock = null;
      });
    } catch (_) {
      // Pode falhar em modo economia de bateria ou iOS < 18.4 standalone
      timer.wakeLock = null;
    }
  }

  async function releaseWakeLock() {
    if (!timer.wakeLock) return;
    try {
      await timer.wakeLock.release();
    } catch (_) {
      // Ignora erro se o navegador já liberou o lock
    }
    timer.wakeLock = null;
  }

  function updateSoundButtonUI() {
    const enabled = Boolean(state.settings.soundEnabled);
    els.btnTimerSound.classList.toggle("active", enabled);
    els.btnTimerSound.querySelector("span").textContent = enabled ? "Som ON" : "Som OFF";
  }

  function updateTimerUI() {
    els.timerDisplay.textContent = formatTime(timer.remainingSeconds);
    const pct = timer.totalSeconds > 0 ? (timer.remainingSeconds / timer.totalSeconds) * 100 : 0;
    els.timerProgressBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    els.btnTimerToggle.textContent = timer.running ? "Pausar" : "Iniciar";

    els.timerPresetBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.seconds) === timer.totalSeconds);
    });
  }

  function clearTimerAlert() {
    els.timerCard.classList.remove("timer-finished");
    els.timerAlertBanner.classList.add("hidden");
  }

  async function playAlertBeep() {
    if (!state.settings.soundEnabled) return;
    try {
      const ctx = await unlockAudioContext();
      if (!ctx || ctx.state !== "running") return;

      // Sequência de 3 bipes limpos de final de descanso
      const now = ctx.currentTime;
      [0, 0.22, 0.44].forEach((offset, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(i === 2 ? 1046.5 : 880, now + offset);

        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.22, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.17);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.18);
      });
    } catch (err) {
      console.warn("Aviso sonoro indisponível:", err);
    }
  }

  function finishTimer() {
    timer.running = false;
    timer.endTime = null;
    timer.remainingSeconds = 0;
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
    persistTimerState();
    releaseWakeLock();

    els.timerStatus.textContent = "Descanso finalizado!";
    els.timerCard.classList.add("timer-finished");
    els.timerAlertBanner.classList.remove("hidden");
    updateTimerUI();

    playAlertBeep();
    if ("vibrate" in navigator) {
      try {
        navigator.vibrate([200, 100, 200]);
      } catch (_) {}
    }
  }

  function syncTimerFromClock() {
    if (!timer.running || !timer.endTime) return;
    const remainingMs = timer.endTime - Date.now();
    if (remainingMs <= 0) {
      finishTimer();
      return;
    }
    const nextSeconds = Math.ceil(remainingMs / 1000);
    if (nextSeconds !== timer.remainingSeconds) {
      timer.remainingSeconds = nextSeconds;
      updateTimerUI();
    }
  }

  function pauseTimer() {
    if (timer.running && timer.endTime) {
      timer.remainingSeconds = Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
    }
    timer.running = false;
    timer.endTime = null;
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
    persistTimerState();
    releaseWakeLock();

    if (timer.remainingSeconds > 0) {
      els.timerStatus.textContent = "Pausado";
    }
    updateTimerUI();
  }

  function startTimer(customSeconds = null, fromUserGesture = true) {
    clearTimerAlert();

    // Desbloqueia o AudioContext no gesto do usuário (obrigatório no iOS/Android)
    if (fromUserGesture && state.settings.soundEnabled) {
      unlockAudioContext();
    }

    if (typeof customSeconds === "number" && customSeconds > 0) {
      timer.totalSeconds = customSeconds;
      timer.remainingSeconds = customSeconds;
    } else if (timer.remainingSeconds <= 0) {
      timer.remainingSeconds = timer.totalSeconds;
    }

    if (timer.intervalId) clearInterval(timer.intervalId);
    timer.running = true;
    timer.endTime = Date.now() + timer.remainingSeconds * 1000;
    persistTimerState();
    acquireWakeLock();

    els.timerStatus.textContent = "Descansando...";
    updateTimerUI();

    // Checa a cada 250ms usando relógio real (Date.now) para eliminar drift
    timer.intervalId = setInterval(syncTimerFromClock, 250);
  }

  function adjustTimerSeconds(deltaSeconds) {
    if (timer.running && timer.endTime) {
      const currentRemaining = Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
      const updated = Math.max(5, currentRemaining + deltaSeconds);
      timer.remainingSeconds = updated;
      if (updated > timer.totalSeconds) timer.totalSeconds = updated;
      timer.endTime = Date.now() + updated * 1000;
      persistTimerState();
    } else {
      timer.remainingSeconds = Math.max(5, timer.remainingSeconds + deltaSeconds);
      if (timer.remainingSeconds > timer.totalSeconds) {
        timer.totalSeconds = timer.remainingSeconds;
      }
    }
    if (deltaSeconds > 0) clearTimerAlert();
    updateTimerUI();
  }

  function resetTimer() {
    pauseTimer();
    clearTimerAlert();
    timer.remainingSeconds = timer.totalSeconds;
    els.timerStatus.textContent = "Pronto para iniciar";
    updateTimerUI();
  }

  function restorePersistedTimer() {
    try {
      const raw = localStorage.getItem(TIMER_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved.endTime !== "number") {
        localStorage.removeItem(TIMER_STORAGE_KEY);
        return;
      }

      const remainingMs = saved.endTime - Date.now();
      if (remainingMs <= 0) {
        localStorage.removeItem(TIMER_STORAGE_KEY);
        return;
      }

      timer.totalSeconds = Number(saved.totalSeconds) || Math.ceil(remainingMs / 1000);
      timer.remainingSeconds = Math.ceil(remainingMs / 1000);
      timer.running = true;
      timer.endTime = saved.endTime;
      els.timerStatus.textContent = "Descansando...";
      acquireWakeLock();
      updateTimerUI();
      timer.intervalId = setInterval(syncTimerFromClock, 250);
    } catch (_) {
      localStorage.removeItem(TIMER_STORAGE_KEY);
    }
  }

  // Re-sincroniza cronômetro, Wake Lock e áudio ao retornar do segundo plano / tela bloqueada
  function handleAppResume() {
    if (document.visibilityState === "visible") {
      if (timer.running) {
        acquireWakeLock();
        if (
          timer.audioCtx &&
          (timer.audioCtx.state === "suspended" || timer.audioCtx.state === "interrupted")
        ) {
          timer.audioCtx.resume().catch(() => {});
        }
        syncTimerFromClock();
      }
    }
  }

  document.addEventListener("visibilitychange", handleAppResume);
  window.addEventListener("pageshow", handleAppResume);

  /* --------------------------------------------------------------------------
     10. BANCO DE EXERCÍCIOS (MODAL) E EXPORTAÇÃO WHATSAPP
     -------------------------------------------------------------------------- */
  function renderBankList() {
    const query = els.bankSearchInput.value.trim().toLowerCase();
    const grupo = els.bankFilterGrupo.value;
    const local = els.bankFilterLocal.value;
    const nivel = els.bankFilterNivel.value;

    const filtered = getAllExercises().filter((ex) => {
      if (grupo !== "Todos" && ex.grupo !== grupo) return false;
      if (local !== "Todos" && ex.local !== local) return false;
      if (nivel !== "Todos" && ex.nivel !== nivel) return false;
      if (query) {
        const hay = `${ex.nome} ${ex.grupo} ${ex.equipamento || ""} ${ex.dica || ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    els.bankCountText.textContent = `${filtered.length} ${filtered.length === 1 ? "exercício encontrado" : "exercícios encontrados"}`;

    if (filtered.length === 0) {
      els.bankList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <h3>Nenhum exercício encontrado</h3>
          <p>Tente limpar os filtros ou cadastre seu próprio exercício personalizado.</p>
        </div>
      `;
      return;
    }

    els.bankList.innerHTML = filtered
      .map((ex) => {
        const localClass = ex.local === "Casa" ? "tag-casa" : "tag-academia";
        return `
          <div class="bank-item">
            <div class="bank-item-top">
              <div>
                <h4>${escapeHtml(ex.nome)}</h4>
                <div class="tags-row">
                  <span class="tag tag-grupo">${escapeHtml(ex.grupo)}</span>
                  <span class="tag ${localClass}">${escapeHtml(ex.local)}</span>
                  <span class="tag tag-nivel">${escapeHtml(ex.nivel)}</span>
                  ${ex.equipamento ? `<span class="tag tag-grupo">${escapeHtml(ex.equipamento)}</span>` : ""}
                  ${ex.custom ? `<span class="tag tag-custom">Personalizado</span>` : ""}
                </div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-add-bank-id="${ex.id}">
                + Adicionar
              </button>
            </div>
            ${ex.dica ? `<p class="bank-item-tip">${escapeHtml(ex.dica)}</p>` : ""}
          </div>
        `;
      })
      .join("");
  }

  let exportScope = "semana";

  function buildWhatsappText(scope) {
    const lines = [];
    lines.push("🏋️ *MINHA FICHA DE TREINO — FITFORGE*");
    lines.push(`📍 Local: *${state.config.local}* | 🎯 Objetivo: *${state.config.objetivo}* | 📊 Nível: *${state.config.nivel}*`);
    lines.push("");

    const targetDays =
      scope === "dia"
        ? DAYS_META.filter((d) => d.key === state.selectedFichaDay)
        : DAYS_META;

    targetDays.forEach((day) => {
      const d = state.week[day.key];
      if (!d.active) {
        if (scope === "semana") {
          lines.push(`📅 *${day.name}:* Descanso 🧘`);
        } else {
          lines.push(`📅 *${day.name}:* Dia de Descanso 🧘`);
        }
        return;
      }

      lines.push(`📅 *${day.name.toUpperCase()} — ${d.title}*`);
      if (d.exercises.length === 0) {
        lines.push("  _(Sem exercícios cadastrados)_");
      } else {
        d.exercises.forEach((ex, i) => {
          const cargaStr = Number(ex.carga) > 0 ? ` | ${ex.carga}kg` : "";
          lines.push(
            `  ${i + 1}. *${ex.nome}* (${ex.grupo})\n     ${ex.series}x ${ex.reps}${cargaStr} • Descanso: ${ex.descanso}s`
          );
        });
      }
      lines.push("");
    });

    return lines.join("\n").trim();
  }

  function refreshExportModal() {
    const text = buildWhatsappText(exportScope);
    els.exportTextarea.value = text;
    els.btnOpenWhatsappLink.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    els.exportScopeToggle.querySelectorAll(".segment-btn").forEach((btn) => {
      btn.classList.toggle("selected", btn.dataset.scope === exportScope);
    });
  }

  /* --------------------------------------------------------------------------
     11. EVENTOS E INTERAÇÕES
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Navegação entre abas
    els.navTabs.forEach((btn) => {
      btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
    });

    // Gerador: Local
    els.configLocal.addEventListener("click", (e) => {
      const card = e.target.closest(".select-card");
      if (!card) return;
      state.config.local = card.dataset.value;
      saveState();
      renderConfigTab();
      renderHeader();
    });

    // Gerador: Objetivo
    els.configObjetivo.addEventListener("click", (e) => {
      const card = e.target.closest(".select-card");
      if (!card) return;
      state.config.objetivo = card.dataset.value;
      saveState();
      renderConfigTab();
      renderHeader();
    });

    // Gerador: Nível
    els.configNivel.addEventListener("click", (e) => {
      const btn = e.target.closest(".segment-btn");
      if (!btn) return;
      state.config.nivel = btn.dataset.value;
      saveState();
      renderConfigTab();
    });

    // Gerador: Toggle individual de dias
    els.configDias.addEventListener("click", (e) => {
      const btn = e.target.closest(".weekday-btn");
      if (!btn) return;
      const key = btn.dataset.dayKey;
      const exists = state.config.activeDays.includes(key);
      if (exists) {
        state.config.activeDays = state.config.activeDays.filter((k) => k !== key);
      } else {
        state.config.activeDays.push(key);
      }
      saveState();
      renderConfigTab();
    });

    // Gerador: Atalhos 3, 4, 5, 6 dias
    const dayPresetsMap = {
      3: ["seg", "qua", "sex"],
      4: ["seg", "ter", "qui", "sex"],
      5: ["seg", "ter", "qua", "qui", "sex"],
      6: ["seg", "ter", "qua", "qui", "sex", "sab"]
    };

    els.presetDayBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const count = Number(btn.dataset.presetDays);
        state.config.activeDays = [...(dayPresetsMap[count] || dayPresetsMap[4])];
        saveState();
        renderConfigTab();
      });
    });

    // Botão: Gerar Sugestão de Treino
    els.btnGenerateWorkout.addEventListener("click", () => {
      if (state.config.activeDays.length === 0) {
        showToast("Selecione pelo menos 1 dia na semana.");
        return;
      }
      applyGeneratedPlan(state, true);
      saveState();
      renderHeader();
      showToast("Sugestão de treino gerada com sucesso!");
      setActiveTab("ficha");
    });

    // Botão: Montar do Zero
    els.btnStartFromScratch.addEventListener("click", () => {
      const newWeek = createEmptyWeek();
      const ordered = DAYS_META.map((d) => d.key).filter((k) => state.config.activeDays.includes(k));
      const letters = ["A", "B", "C", "D", "E", "F", "G"];
      ordered.forEach((key, idx) => {
        newWeek[key] = {
          active: true,
          title: `Treino ${letters[idx] || idx + 1}`,
          exercises: []
        };
      });
      state.week = newWeek;
      state.progress = {};
      state.selectedFichaDay = ordered[0] || "seg";
      state.selectedExecDay = ordered[0] || "seg";
      saveState();
      renderHeader();
      showToast("Ficha limpa pronta para montar do zero!");
      setActiveTab("ficha");
    });

    // Ficha Semanal: trocar dia selecionado
    els.fichaDayTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ficha-day]");
      if (!btn) return;
      state.selectedFichaDay = btn.dataset.fichaDay;
      saveState();
      renderFichaTab();
    });

    // Ficha Semanal: editar título do dia
    els.inputDayTitle.addEventListener("input", () => {
      state.week[state.selectedFichaDay].title = els.inputDayTitle.value;
      saveState();
    });

    // Ficha Semanal: alternar dia de treino / descanso
    els.toggleDayActive.addEventListener("change", () => {
      const day = state.week[state.selectedFichaDay];
      day.active = els.toggleDayActive.checked;
      if (day.active && (!day.title || day.title === "Descanso")) {
        day.title = "Treino Personalizado";
      } else if (!day.active) {
        day.title = "Descanso";
      }
      saveState();
      renderFichaTab();
    });

    // Ficha Semanal: editar campos inline, reordenar e remover
    els.fichaExerciseList.addEventListener("input", (e) => {
      const input = e.target.closest("[data-edit-field]");
      if (!input) return;
      const idx = Number(input.dataset.index);
      const field = input.dataset.editField;
      const item = state.week[state.selectedFichaDay].exercises[idx];
      if (!item) return;

      if (field === "reps") {
        item[field] = input.value;
      } else {
        const val = Number(input.value);
        item[field] = Number.isNaN(val) ? 0 : val;
      }
      saveState();

      // Atualiza estatísticas rápidas quando séries mudam
      if (field === "series") {
        const dayData = state.week[state.selectedFichaDay];
        const totalSeries = dayData.exercises.reduce((acc, ex) => acc + (Number(ex.series) || 0), 0);
        const estimatedMin = Math.round(totalSeries * 2.2);
        els.fichaDayStats.innerHTML = `
          <span class="stat-chip"><strong>${dayData.exercises.length}</strong> exercícios</span>
          <span class="stat-chip"><strong>${totalSeries}</strong> séries totais</span>
          <span class="stat-chip">~<strong>${estimatedMin} min</strong> estimados</span>
        `;
      }
    });

    els.fichaExerciseList.addEventListener("click", (e) => {
      const moveBtn = e.target.closest("[data-move]");
      if (moveBtn) {
        const idx = Number(moveBtn.dataset.index);
        const dir = moveBtn.dataset.move;
        const list = state.week[state.selectedFichaDay].exercises;
        const target = dir === "up" ? idx - 1 : idx + 1;
        if (target >= 0 && target < list.length) {
          [list[idx], list[target]] = [list[target], list[idx]];
          saveState();
          renderFichaTab();
        }
        return;
      }

      const removeBtn = e.target.closest("[data-remove-index]");
      if (removeBtn) {
        const idx = Number(removeBtn.dataset.removeIndex);
        const removed = state.week[state.selectedFichaDay].exercises.splice(idx, 1)[0];
        if (removed && state.progress[state.selectedFichaDay]) {
          delete state.progress[state.selectedFichaDay][removed.instanceId];
        }
        saveState();
        renderFichaTab();
        showToast("Exercício removido da ficha.");
      }
    });

    // Modal Banco de Exercícios
    els.btnOpenBankModal.addEventListener("click", () => {
      els.bankFilterLocal.value = state.config.local;
      renderBankList();
      openModal(els.modalBank);
    });

    [els.bankSearchInput, els.bankFilterGrupo, els.bankFilterLocal, els.bankFilterNivel].forEach((el) => {
      el.addEventListener("input", renderBankList);
      el.addEventListener("change", renderBankList);
    });

    els.bankList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-bank-id]");
      if (!btn) return;
      const exercise = getAllExercises().find((ex) => ex.id === btn.dataset.addBankId);
      if (!exercise) return;

      const day = state.week[state.selectedFichaDay];
      if (!day.active) {
        day.active = true;
        if (day.title === "Descanso") day.title = "Treino Personalizado";
      }

      day.exercises.push(createWorkoutInstance(exercise, state.config.objetivo, state.config.nivel));
      saveState();
      renderFichaTab();

      const originalText = btn.textContent;
      btn.textContent = "✓ Adicionado";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 900);
      showToast(`"${exercise.nome}" adicionado!`);
    });

    // Modal Exercício Personalizado
    els.btnOpenCustomModal.addEventListener("click", () => {
      els.customExerciseForm.reset();
      document.getElementById("customLocal").value = state.config.local;
      openModal(els.modalCustom);
    });

    els.customExerciseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("customNome").value.trim();
      if (!nome) return;

      const newEx = {
        id: uid("custom"),
        nome,
        grupo: document.getElementById("customGrupo").value,
        local: document.getElementById("customLocal").value,
        nivel: document.getElementById("customNivel").value,
        equipamento: document.getElementById("customEquipamento").value.trim() || "Personalizado",
        dica: document.getElementById("customDica").value.trim(),
        custom: true
      };

      state.customExercises.unshift(newEx);

      const day = state.week[state.selectedFichaDay];
      if (!day.active) {
        day.active = true;
        if (day.title === "Descanso") day.title = "Treino Personalizado";
      }

      day.exercises.push({
        instanceId: uid("item"),
        exerciseId: newEx.id,
        nome: newEx.nome,
        grupo: newEx.grupo,
        local: newEx.local,
        nivel: newEx.nivel,
        equipamento: newEx.equipamento,
        dica: newEx.dica,
        custom: true,
        series: Number(document.getElementById("customSeries").value) || 3,
        reps: document.getElementById("customReps").value.trim() || "10-12",
        carga: Number(document.getElementById("customCarga").value) || 0,
        descanso: Number(document.getElementById("customDescanso").value) || 60
      });

      saveState();
      renderFichaTab();
      closeModal(els.modalCustom);
      showToast(`Exercício "${nome}" criado e adicionado!`);
    });

    // Execução: trocar dia
    els.execDayTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exec-day]");
      if (!btn) return;
      state.selectedExecDay = btn.dataset.execDay;
      saveState();
      renderExecucaoTab();
    });

    // Execução: marcar séries, ajustar carga e acionar descanso rápido
    els.execExerciseList.addEventListener("change", (e) => {
      const chk = e.target.closest("[data-exec-check]");
      if (chk) {
        const instanceId = chk.dataset.execCheck;
        const setIdx = Number(chk.dataset.setIdx);
        const restSeconds = Number(chk.dataset.rest) || 60;
        const dayKey = state.selectedExecDay;

        if (!state.progress[dayKey]) state.progress[dayKey] = {};
        if (!Array.isArray(state.progress[dayKey][instanceId])) {
          state.progress[dayKey][instanceId] = [];
        }
        state.progress[dayKey][instanceId][setIdx] = chk.checked;
        saveState();
        renderExecucaoTab();

        if (chk.checked && state.settings.autoRest) {
          startTimer(restSeconds);
        }
        return;
      }

      const loadInput = e.target.closest("[data-exec-load-index]");
      if (loadInput) {
        const idx = Number(loadInput.dataset.execLoadIndex);
        const item = state.week[state.selectedExecDay].exercises[idx];
        if (item) {
          item.carga = Number(loadInput.value) || 0;
          saveState();
          showToast("Carga atualizada!");
        }
      }
    });

    els.execExerciseList.addEventListener("click", (e) => {
      const restBtn = e.target.closest("[data-start-rest]");
      if (!restBtn) return;
      const secs = Number(restBtn.dataset.startRest) || 60;
      startTimer(secs);
      els.timerCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    els.btnResetDayProgress.addEventListener("click", () => {
      state.progress[state.selectedExecDay] = {};
      saveState();
      renderExecucaoTab();
      showToast("Marcações do dia reiniciadas.");
    });

    // Cronômetro: presets e controles
    els.timerPresetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const secs = Number(btn.dataset.seconds);
        startTimer(secs);
      });
    });

    els.btnTimerToggle.addEventListener("click", () => {
      if (timer.running) {
        pauseTimer();
      } else {
        startTimer();
      }
    });

    els.btnTimerMinus.addEventListener("click", () => {
      adjustTimerSeconds(-15);
    });

    els.btnTimerPlus.addEventListener("click", () => {
      adjustTimerSeconds(15);
    });

    els.btnTimerReset.addEventListener("click", resetTimer);
    els.btnDismissTimerAlert.addEventListener("click", clearTimerAlert);

    els.btnTimerSound.addEventListener("click", () => {
      state.settings.soundEnabled = !state.settings.soundEnabled;
      saveState();
      updateSoundButtonUI();
      if (state.settings.soundEnabled) {
        unlockAudioContext();
      }
    });

    els.chkAutoRest.addEventListener("change", () => {
      state.settings.autoRest = els.chkAutoRest.checked;
      saveState();
    });

    // Exportar WhatsApp
    const openExportHandler = () => {
      refreshExportModal();
      openModal(els.modalExport);
    };

    els.btnOpenExport.addEventListener("click", openExportHandler);
    els.btnQuickExportFicha.addEventListener("click", openExportHandler);

    els.exportScopeToggle.addEventListener("click", (e) => {
      const btn = e.target.closest(".segment-btn");
      if (!btn) return;
      exportScope = btn.dataset.scope;
      refreshExportModal();
    });

    els.btnCopyWhatsapp.addEventListener("click", async () => {
      const text = els.exportTextarea.value;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          els.exportTextarea.select();
          document.execCommand("copy");
        }
        showToast("Ficha copiada! Pronta para colar no WhatsApp.");
      } catch {
        els.exportTextarea.select();
        document.execCommand("copy");
        showToast("Ficha copiada para a área de transferência!");
      }
    });

    // Backup JSON (Exportar / Importar)
    if (els.btnOpenBackup && els.modalBackup) {
      els.btnOpenBackup.addEventListener("click", () => {
        refreshPersistentStorageStatus();
        openModal(els.modalBackup);
      });
    }

    if (els.btnExportBackupJson) {
      els.btnExportBackupJson.addEventListener("click", exportBackupJson);
    }

    if (els.btnTriggerImportJson && els.inputImportBackupJson) {
      els.btnTriggerImportJson.addEventListener("click", () => {
        els.inputImportBackupJson.value = "";
        els.inputImportBackupJson.click();
      });

      els.inputImportBackupJson.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          importBackupJson(file);
        }
      });
    }

    // Reset de dados
    els.btnOpenReset.addEventListener("click", () => openModal(els.modalReset));

    els.btnConfirmReset.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TIMER_STORAGE_KEY);
      state = createDefaultState();
      saveState();
      resetTimer();
      renderHeader();
      renderConfigTab();
      renderFichaTab();
      renderExecucaoTab();
      closeModal(els.modalReset);
      setActiveTab("montar");
      showToast("Todos os dados foram resetados.");
    });

    // Fechar modais (botão X, Cancelar ou clique no backdrop)
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.closeModal);
        if (modal) closeModal(modal);
      });
    });

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay:not(.hidden)").forEach((m) => closeModal(m));
      }
    });
  }

  /* --------------------------------------------------------------------------
     12. BACKUP JSON, ARMAZENAMENTO PERSISTENTE E PWA (SERVICE WORKER)
     -------------------------------------------------------------------------- */
  function exportBackupJson() {
    try {
      const payload = {
        app: "FitForge",
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        data: state
      };

      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json"
      });
      const url = URL.createObjectURL(blob);
      const dateStr = new Date().toISOString().slice(0, 10);

      const link = document.createElement("a");
      link.href = url;
      link.download = `fitforge-backup-${dateStr}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      showToast("Backup JSON exportado com sucesso!");
    } catch (err) {
      console.warn("Erro ao exportar backup JSON:", err);
      showToast("Não foi possível exportar o backup.");
    }
  }

  async function importBackupJson(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      // Aceita tanto o formato envelopado ({ app: "FitForge", data }) quanto o objeto de estado direto
      const candidate =
        parsed && typeof parsed === "object" && parsed.data && typeof parsed.data === "object"
          ? parsed.data
          : parsed;

      if (!candidate || typeof candidate !== "object" || (!candidate.week && !candidate.config)) {
        throw new Error("Arquivo não contém uma ficha válida do FitForge.");
      }

      state = normalizeStateObject(candidate);
      saveState();
      renderHeader();
      renderConfigTab();
      renderFichaTab();
      renderExecucaoTab();
      updateSoundButtonUI();
      closeModal(els.modalBackup);
      showToast("Backup restaurado com sucesso!");
    } catch (err) {
      console.warn("Erro ao importar backup JSON:", err);
      showToast("Arquivo JSON inválido ou incompatível.");
    }
  }

  async function refreshPersistentStorageStatus(requestPersist = false) {
    const badge = els.backupStorageStatus;
    if (!navigator.storage || typeof navigator.storage.persisted !== "function") {
      if (badge) {
        badge.classList.remove("is-persisted");
        badge.textContent = "Armazenamento local ativo. Faça backups JSON periódicos para segurança extra.";
      }
      return;
    }

    try {
      let persisted = await navigator.storage.persisted();
      if (!persisted && requestPersist && typeof navigator.storage.persist === "function") {
        persisted = await navigator.storage.persist();
      }

      if (badge) {
        badge.classList.toggle("is-persisted", Boolean(persisted));
        badge.textContent = persisted
          ? "Armazenamento persistente ativo — protegido contra limpeza automática do navegador."
          : "Armazenamento padrão — adicione à Tela Inicial e salve backups JSON periodicamente.";
      }
    } catch (_) {
      if (badge) {
        badge.classList.remove("is-persisted");
        badge.textContent = "Armazenamento local ativo neste dispositivo.";
      }
    }
  }

  function initPwa() {
    // Solicita proteção de persistência em segundo plano (Android Chrome e Safari/iOS 17+ PWA)
    refreshPersistentStorageStatus(true);

    // Botão discreto de instalação no Android/Chrome (beforeinstallprompt)
    let deferredInstallPrompt = null;
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (els.btnInstallPwa) {
        els.btnInstallPwa.classList.remove("hidden");
      }
    });

    if (els.btnInstallPwa) {
      els.btnInstallPwa.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try {
          const choice = await deferredInstallPrompt.userChoice;
          if (choice.outcome === "accepted") {
            els.btnInstallPwa.classList.add("hidden");
          }
        } catch (_) {}
        deferredInstallPrompt = null;
      });
    }

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      if (els.btnInstallPwa) {
        els.btnInstallPwa.classList.add("hidden");
      }
      refreshPersistentStorageStatus(true);
      showToast("FitForge instalado! Agora funciona 100% offline.");
    });

    // Registro do Service Worker com atualização controlada pelo usuário
    if (!("serviceWorker" in navigator)) return;

    let waitingWorker = null;
    let refreshing = false;

    const showUpdatePrompt = (worker) => {
      waitingWorker = worker;
      if (els.pwaUpdateBanner) {
        els.pwaUpdateBanner.classList.remove("hidden");
      }
    };

    if (els.btnApplyPwaUpdate) {
      els.btnApplyPwaUpdate.addEventListener("click", () => {
        if (waitingWorker) {
          waitingWorker.postMessage({ type: "SKIP_WAITING" });
        }
      });
    }

    if (els.btnDismissPwaUpdate) {
      els.btnDismissPwaUpdate.addEventListener("click", () => {
        if (els.pwaUpdateBanner) {
          els.pwaUpdateBanner.classList.add("hidden");
        }
      });
    }

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    window.addEventListener("load", async () => {
      try {
        const reg = await navigator.serviceWorker.register("./sw.js", {
          scope: "./",
          updateViaCache: "none"
        });

        if (reg.waiting && navigator.serviceWorker.controller) {
          showUpdatePrompt(reg.waiting);
        }

        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              showUpdatePrompt(newWorker);
            }
          });
        });
      } catch (err) {
        console.warn("Service Worker indisponível neste ambiente:", err);
      }
    });
  }

  /* --------------------------------------------------------------------------
     13. INICIALIZAÇÃO
     -------------------------------------------------------------------------- */
  function init() {
    state = loadState();
    bindEvents();
    renderHeader();
    renderConfigTab();
    renderFichaTab();
    renderExecucaoTab();
    updateTimerUI();
    restorePersistedTimer();
    setActiveTab(state.activeTab || "montar");
    initPwa();
  }

  init();
})();
