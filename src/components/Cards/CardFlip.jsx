import { useState, useCallback, memo } from 'react';
import { BIOMAS } from '../../data/biomas';
import { useGame } from '../../contexts/GameContext';

const InfoItem = memo(function InfoItem({ icon, label, value, cor }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: 10,
      padding: '10px 12px',
      border: `1px solid ${cor}22`,
    }}>
      <div style={{ fontSize: 16, marginBottom: 3 }}>{icon}</div>
      <div style={{
        fontSize: 10,
        color: '#888',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
      }}>
        {label}
      </div>
      <div style={{ fontSize: 12, color: '#333', marginTop: 2, lineHeight: 1.4 }}>
        {value}
      </div>
    </div>
  );
});

export const CardFlip = memo(function CardFlip({ biomaId, selecionado }) {
  const [virado, setVirado] = useState(false);
  const { acoes } = useGame();
  const b = BIOMAS[biomaId];
  if (!b) return null;

  const handleVirar = useCallback(() => {
    if (!virado) acoes.registrarCardVirado(biomaId);
    setVirado(v => !v);
  }, [virado, biomaId, acoes]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleVirar();
    }
  }, [handleVirar]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Card do bioma ${b.nome}. ${virado ? 'Clique para ver a frente.' : 'Clique para ver detalhes.'}`}
      aria-expanded={virado}
      onClick={handleVirar}
      onKeyDown={handleKeyDown}
      style={{
        cursor: 'pointer',
        perspective: '1000px',
        width: '100%',
        height: 220,
        outline: 'none',
      }}
    >
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.55s cubic-bezier(0.4,0,0.2,1)',
        transform: virado ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>

        {/* FRENTE */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          borderRadius: 16,
          background: `linear-gradient(145deg, ${b.corHex}ee, ${b.corHex})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          border: selecionado ? '3px solid #FFD700' : '3px solid transparent',
          boxShadow: selecionado
            ? '0 0 20px rgba(255,215,0,0.35)'
            : '0 4px 16px rgba(0,0,0,0.18)',
        }}>
          <div style={{ fontSize: 46 }}>{b.emoji}</div>
          <div style={{
            color: 'white',
            fontWeight: 900,
            fontSize: 18,
            marginTop: 8,
            textAlign: 'center',
            padding: '0 12px',
          }}>
            {b.numero}. {b.nome}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 6 }}>
            {b.clima}
          </div>
          <div style={{
            marginTop: 12,
            background: 'rgba(255,255,255,0.2)',
            borderRadius: 999,
            padding: '4px 12px',
            fontSize: 11,
            color: 'white',
          }}>
            👆 Clique para detalhes
          </div>
        </div>

        {/* VERSO */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          borderRadius: 16,
          background: b.corClaraHex,
          border: `2.5px solid ${b.corHex}`,
          padding: 14,
          boxSizing: 'border-box',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}>
          <div style={{
            fontWeight: 800,
            color: b.corHex,
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}>
            {b.emoji} {b.nome}
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 5,
            flex: 1,
          }}>
            <InfoItem icon="🌡️" label="Clima" value={b.clima} cor={b.corHex} />
            <InfoItem icon="🌿" label="Vegetação" value={b.vegetacao} cor={b.corHex} />
            <InfoItem icon="🐾" label="Fauna" value={b.fauna} cor={b.corHex} />
            <InfoItem icon="⭐" label="Destaque" value={b.destaque} cor={b.corHex} />
          </div>

          <div style={{
            background: b.corHex,
            color: 'white',
            borderRadius: 8,
            padding: '5px 10px',
            fontSize: 10,
            fontWeight: 700,
          }}>
            📝 ENEM: {b.dicaEnem}
          </div>
        </div>
      </div>
    </div>
  );
});

