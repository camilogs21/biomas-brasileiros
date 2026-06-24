import { useGame } from '../../contexts/GameContext';

const CORES_TOAST = {
  conquista: { bg: '#fdf3d0', border: '#8B6914', icon: '🏆' },
  sucesso:   { bg: '#d4edda', border: '#1a5e2a', icon: '✅' },
  info:      { bg: '#dbeafe', border: '#1565c0', icon: 'ℹ️' },
  xp:        { bg: '#d5f0e0', border: '#145a32', icon: '⭐' },
};

function ToastItem({ toast, onRemover }) {
  const estilo = CORES_TOAST[toast.tipo] ?? CORES_TOAST.info;

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={() => onRemover(toast.id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        background: estilo.bg,
        border: `2px solid ${estilo.border}`,
        borderRadius: 12,
        padding: '10px 14px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
        cursor: 'pointer',
        animation: 'slideIn 0.3s ease',
        minWidth: 200,
        maxWidth: 300,
      }}
    >
      <span style={{ fontSize: 20 }}>{toast.emoji ?? estilo.icon}</span>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13, color: '#1a1a1a' }}>
          {toast.titulo}
        </div>
        {toast.subtitulo && (
          <div style={{ fontSize: 11, color: '#555', marginTop: 2 }}>
            {toast.subtitulo}
          </div>
        )}
      </div>
    </div>
  );
}

export function ToastContainer() {
  const { toasts, removerToast } = useGame();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      aria-label="Notificações"
      style={{
        position: 'fixed',
        bottom: 24,
        right: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 100,
      }}
    >
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemover={removerToast} />
      ))}
    </div>
  );
}

