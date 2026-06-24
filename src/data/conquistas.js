// Conquistas do sistema de gamificação
// Padrão: { id, titulo, descricao, emoji, xp, tipo, criterio }

export const CONQUISTAS = [
  {
    id: 'primeiro_acerto',
    titulo: 'Primeiro Passo',
    descricao: 'Acertou sua primeira questão!',
    emoji: '🌱',
    xp: 10,
    tipo: 'quiz',
    criterio: { acertos: 1 },
  },
  {
    id: 'explorador',
    titulo: 'Explorador',
    descricao: 'Visualizou todos os 6 biomas no mapa',
    emoji: '🗺️',
    xp: 30,
    tipo: 'mapa',
    criterio: { biomasVistos: 6 },
  },
  {
    id: 'sequencia_3',
    titulo: 'Em Sequência!',
    descricao: 'Acertou 3 questões seguidas',
    emoji: '🔥',
    xp: 20,
    tipo: 'quiz',
    criterio: { sequencia: 3 },
  },
  {
    id: 'sequencia_5',
    titulo: 'Imbatível',
    descricao: 'Acertou 5 questões seguidas',
    emoji: '⚡',
    xp: 40,
    tipo: 'quiz',
    criterio: { sequencia: 5 },
  },
  {
    id: 'nota_maxima',
    titulo: 'Nota Máxima',
    descricao: 'Acertou todas as questões do quiz!',
    emoji: '🏆',
    xp: 100,
    tipo: 'quiz',
    criterio: { percentual: 100 },
  },
  {
    id: 'estudioso',
    titulo: 'Estudioso',
    descricao: 'Virou todos os cards de todos os biomas',
    emoji: '📚',
    xp: 25,
    tipo: 'cards',
    criterio: { cardsVirados: 6 },
  },
  {
    id: 'mestre_amazonia',
    titulo: 'Mestre da Amazônia',
    descricao: 'Acertou todas as questões sobre a Amazônia',
    emoji: '🌳',
    xp: 50,
    tipo: 'bioma',
    criterio: { bioma: 'amazonia' },
  },
  {
    id: 'mestre_caatinga',
    titulo: 'Filho do Sertão',
    descricao: 'Acertou todas as questões sobre a Caatinga',
    emoji: '🌵',
    xp: 50,
    tipo: 'bioma',
    criterio: { bioma: 'caatinga' },
  },
  {
    id: 'persistente',
    titulo: 'Persistente',
    descricao: 'Completou o quiz mais de uma vez',
    emoji: '💪',
    xp: 15,
    tipo: 'quiz',
    criterio: { tentativas: 2 },
  },
];

export const CONQUISTAS_MAP = Object.fromEntries(
  CONQUISTAS.map(c => [c.id, c])
);

