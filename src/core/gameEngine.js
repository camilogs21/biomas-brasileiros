// Game Engine — Biomas Brasileiros
// Toda lógica de XP, níveis e pontuação fica aqui.
// Nenhum componente React deve importar esta lógica diretamente.
// Use o GameContext para acessar o estado do jogo.

// --- REGRAS DE XP ---
export const XP_RULES = {
  ACERTO:          10,
  SEQUENCIA_3:      5,  // bônus ao acertar 3 seguidas
  SEQUENCIA_5:     15,  // bônus ao acertar 5 seguidas
  BIOMA_VISTO:      5,  // ao explorar um bioma no mapa
  CARD_VIRADO:      3,  // ao virar um card
  QUIZ_COMPLETO:   50,  // ao completar o quiz
  QUIZ_PERFEITO:  100,  // ao acertar 100% do quiz
};

// --- FÓRMULA DE NÍVEL ---
// Level = floor(√(XP / 50))
export function calcularNivel(xp) {
  return Math.floor(Math.sqrt(xp / 50));
}

// XP necessário para atingir um nível
export function xpParaNivel(nivel) {
  return nivel * nivel * 50;
}

// Progresso dentro do nível atual (0 a 1)
export function progressoNivel(xp) {
  const nivelAtual = calcularNivel(xp);
  const xpAtual = xpParaNivel(nivelAtual);
  const xpProximo = xpParaNivel(nivelAtual + 1);
  return (xp - xpAtual) / (xpProximo - xpAtual);
}

// Título do nível
export function tituloNivel(nivel) {
  const titulos = [
    'Curioso',        // 0
    'Explorador',     // 1
    'Naturalista',    // 2
    'Pesquisador',    // 3
    'Cientista',      // 4
    'Especialista',   // 5
    'Mestre',         // 6
    'Guardião',       // 7
    'Sábio dos Biomas', // 8+
  ];
  return titulos[Math.min(nivel, titulos.length - 1)];
}

// --- CÁLCULO DE XP POR AÇÃO ---
export function calcularXpAcerto(sequenciaAtual) {
  let xp = XP_RULES.ACERTO;
  if (sequenciaAtual >= 5) xp += XP_RULES.SEQUENCIA_5;
  else if (sequenciaAtual >= 3) xp += XP_RULES.SEQUENCIA_3;
  return xp;
}

// --- ESTADO INICIAL ---
export function criarEstadoInicial() {
  return {
    xp: 0,
    nivel: 0,
    sequencia: 0,
    maiorSequencia: 0,
    totalAcertos: 0,
    totalQuestoes: 0,
    quizzesCompletos: 0,
    biomasVistos: [],
    cardsVirados: [],
    conquistasDesbloqueadas: [],
    ultimaAtividade: null,
  };
}

// --- VERIFICAÇÃO DE CONQUISTAS ---
export function verificarConquistas(estado, novasConquistas = []) {
  const { totalAcertos, sequencia, quizzesCompletos, biomasVistos, cardsVirados } = estado;
  const jaDesbloqueadas = new Set(estado.conquistasDesbloqueadas);
  const novas = [];

  const checar = (id, condicao) => {
    if (condicao && !jaDesbloqueadas.has(id)) novas.push(id);
  };

  checar('primeiro_acerto', totalAcertos >= 1);
  checar('explorador',      biomasVistos.length >= 6);
  checar('sequencia_3',     sequencia >= 3 || estado.maiorSequencia >= 3);
  checar('sequencia_5',     sequencia >= 5 || estado.maiorSequencia >= 5);
  checar('estudioso',       cardsVirados.length >= 6);
  checar('persistente',     quizzesCompletos >= 2);

  return novas;
}

