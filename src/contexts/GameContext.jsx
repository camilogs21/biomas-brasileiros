import { createContext, useContext, useCallback, useReducer, useEffect, useRef } from 'react';
import { useLocalStorage, isStorageAvailable } from '../hooks/useLocalStorage';
import {
  calcularNivel,
  calcularXpAcerto,
  progressoNivel,
  tituloNivel,
  criarEstadoInicial,
  verificarConquistas,
  XP_RULES,
} from '../core/gameEngine';
import { CONQUISTAS_MAP } from '../data/conquistas';

// --- CONTEXTO ---
const GameContext = createContext(null);

// --- REDUCER ---
function gameReducer(state, action) {
  switch (action.type) {

    case 'ACERTO_QUIZ': {
      const novaSequencia = state.sequencia + 1;
      const xpGanho = calcularXpAcerto(novaSequencia);
      const novoXp = state.xp + xpGanho;
      return {
        ...state,
        xp: novoXp,
        nivel: calcularNivel(novoXp),
        sequencia: novaSequencia,
        maiorSequencia: Math.max(state.maiorSequencia, novaSequencia),
        totalAcertos: state.totalAcertos + 1,
        totalQuestoes: state.totalQuestoes + 1,
        ultimaAtividade: Date.now(),
        _xpGanho: xpGanho,
      };
    }

    case 'ERRO_QUIZ': {
      return {
        ...state,
        sequencia: 0,
        totalQuestoes: state.totalQuestoes + 1,
        ultimaAtividade: Date.now(),
        _xpGanho: 0,
      };
    }

    case 'QUIZ_COMPLETO': {
      const { perfeito } = action.payload;
      const xpBonus = perfeito ? XP_RULES.QUIZ_PERFEITO : XP_RULES.QUIZ_COMPLETO;
      const novoXp = state.xp + xpBonus;
      return {
        ...state,
        xp: novoXp,
        nivel: calcularNivel(novoXp),
        quizzesCompletos: state.quizzesCompletos + 1,
        ultimaAtividade: Date.now(),
        _xpGanho: xpBonus,
      };
    }

    case 'BIOMA_VISTO': {
      const { biomaId } = action.payload;
      if (state.biomasVistos.includes(biomaId)) return state;
      const novoXp = state.xp + XP_RULES.BIOMA_VISTO;
      return {
        ...state,
        xp: novoXp,
        nivel: calcularNivel(novoXp),
        biomasVistos: [...state.biomasVistos, biomaId],
        ultimaAtividade: Date.now(),
        _xpGanho: XP_RULES.BIOMA_VISTO,
      };
    }

    case 'CARD_VIRADO': {
      const { biomaId } = action.payload;
      if (state.cardsVirados.includes(biomaId)) return state;
      const novoXp = state.xp + XP_RULES.CARD_VIRADO;
      return {
        ...state,
        xp: novoXp,
        nivel: calcularNivel(novoXp),
        cardsVirados: [...state.cardsVirados, biomaId],
        ultimaAtividade: Date.now(),
        _xpGanho: XP_RULES.CARD_VIRADO,
      };
    }

    case 'CONQUISTA_DESBLOQUEADA': {
      const { conquistaId } = action.payload;
      if (state.conquistasDesbloqueadas.includes(conquistaId)) return state;
      const conquista = CONQUISTAS_MAP[conquistaId];
      const xpBonus = conquista?.xp ?? 0;
      const novoXp = state.xp + xpBonus;
      return {
        ...state,
        xp: novoXp,
        nivel: calcularNivel(novoXp),
        conquistasDesbloqueadas: [...state.conquistasDesbloqueadas, conquistaId],
      };
    }

    case 'RESETAR':
      return criarEstadoInicial();

    default:
      return state;
  }
}

// --- PROVIDER ---
export function GameProvider({ children }) {
  const [salvo, setSalvo] = useLocalStorage('game_state', criarEstadoInicial());
  const storageDisponivel = isStorageAvailable();

  const [state, dispatch] = useReducer(gameReducer, salvo);

  // Toast notifications
  const [toasts, setToasts] = useLocalStorage('toasts', []);
  const toastId = useRef(0);

  // Sincronizar com localStorage sempre que o estado mudar
  useEffect(() => {
    setSalvo(state);
  }, [state]);

  // Verificar conquistas após cada ação
  useEffect(() => {
    const novas = verificarConquistas(state);
    novas.forEach(conquistaId => {
      dispatch({ type: 'CONQUISTA_DESBLOQUEADA', payload: { conquistaId } });
      adicionarToast({
        tipo: 'conquista',
        titulo: CONQUISTAS_MAP[conquistaId]?.titulo ?? 'Conquista!',
        emoji: CONQUISTAS_MAP[conquistaId]?.emoji ?? '🏆',
      });
    });
  }, [state.totalAcertos, state.sequencia, state.biomasVistos.length, state.cardsVirados.length, state.quizzesCompletos]);

  const adicionarToast = useCallback((toast) => {
    const id = ++toastId.current;
    setToasts(prev => [...(Array.isArray(prev) ? prev : []), { ...toast, id }]);
    setTimeout(() => {
      setToasts(prev => (Array.isArray(prev) ? prev : []).filter(t => t.id !== id));
    }, 3500);
  }, []);

  const removerToast = useCallback((id) => {
    setToasts(prev => (Array.isArray(prev) ? prev : []).filter(t => t.id !== id));
  }, []);

  // Ações públicas
  const acoes = {
    registrarAcerto: useCallback(() => {
      dispatch({ type: 'ACERTO_QUIZ' });
    }, []),

    registrarErro: useCallback(() => {
      dispatch({ type: 'ERRO_QUIZ' });
    }, []),

    registrarQuizCompleto: useCallback((perfeito) => {
      dispatch({ type: 'QUIZ_COMPLETO', payload: { perfeito } });
      adicionarToast({
        tipo: perfeito ? 'sucesso' : 'info',
        titulo: perfeito ? 'Quiz perfeito! +100 XP' : 'Quiz completo! +50 XP',
        emoji: perfeito ? '🏆' : '✅',
      });
    }, [adicionarToast]),

    registrarBiomaVisto: useCallback((biomaId) => {
      dispatch({ type: 'BIOMA_VISTO', payload: { biomaId } });
    }, []),

    registrarCardVirado: useCallback((biomaId) => {
      dispatch({ type: 'CARD_VIRADO', payload: { biomaId } });
    }, []),

    resetar: useCallback(() => {
      dispatch({ type: 'RESETAR' });
    }, []),
  };

  const derivado = {
    nivel: state.nivel,
    tituloNivel: tituloNivel(state.nivel),
    progresso: progressoNivel(state.xp),
    storageDisponivel,
  };

  return (
    <GameContext.Provider value={{ state, acoes, derivado, toasts, removerToast }}>
      {children}
    </GameContext.Provider>
  );
}

// --- HOOK DE CONSUMO ---
export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame deve ser usado dentro de GameProvider');
  return ctx;
}

