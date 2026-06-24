import { useGame } from '../../contexts/GameContext';
import { xpParaNivel } from '../../core/gameEngine';

export function XPBar({ compact = false }) {
  const { state, derivado } = useGame();
  const { xp, nivel } = state;
  const { tituloNivel: titulo, progresso } = derivado;

  const xpAtualNoNivel = xp - xpParaNivel(nivel);
  const xpParaProximo = xpParaNivel(nivel + 1) - xpParaNivel(nivel);

  if (compact) {
    return (
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 8 }}
        aria-label={`Nível ${nivel} — ${xp} XP`}
      >
        <span style={{
          background: 'rgba(255,255,255,0.2)',
          color: 'white',
          borderRadius: 999,
          padding: '2px 10px',
          fontSize: 12,
          fontWeight: 700,
        }}>
          Nv.{nivel}
        </span>
        <div style={{
          flex: 1,
          height: 6,
          background: 'rgba(255,255,255,0.25)',
          borderRadius: 999,
          overflow: 'hidden',
          minWidth: 60,
        }}>
          <div style={{
            height: '100%',
            width: `${Math.round(progresso * 100)}%`,
            background: '#FFD700',
            borderRadius: 999,
            transition: 'width 0.6s ease',
          }} />
        </div>
        <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 11 }}>
          {xp} XP
        </span>
      </div>
    );
  }

  return (
    <div
      style={{ padding: '12px 0' }}
      aria-label={`Nível ${nivel} ${titulo} — ${xpAtualNoNivel} de ${xpParaProximo} XP`}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontWeight: 700, fontSize: 13, color: '#1a5e2a' }}>
          Nível {nivel} — {titulo}
        </span>
        <span style={{ fontSize: 12, color: '#888' }}>
          {xpAtualNoNivel} / {xpParaProximo} XP
        </span>
      </div>
      <div style={{
        height: 10,
        background: '#e0e0e0',
        borderRadius: 999,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${Math.round(progresso * 100)}%`,
          background: 'linear-gradient(90deg, #1a5e2a, #2e7d32)',
          borderRadius: 999,
          transition: 'width 0.6s ease',
        }} />
      </div>
      <div style={{ textAlign: 'right', fontSize: 11, color: '#888', marginTop: 4 }}>
        {xp} XP total
      </div>
    </div>
  );
}

