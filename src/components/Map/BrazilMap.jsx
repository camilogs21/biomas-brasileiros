import { useState, useCallback, memo } from 'react';
import { BRAZIL_STATES } from '../../data/estados';
import { BIOMAS, BIOMAS_LIST } from '../../data/biomas';

const LABEL_POS = {
  amazonia:      { x: 130, y: 170, label: 'Amazônia' },
  cerrado:       { x: 320, y: 320, label: 'Cerrado' },
  caatinga:      { x: 430, y: 185, label: 'Caatinga' },
  mataAtlantica: { x: 445, y: 375, label: 'Mata Atlântica' },
  pampa:         { x: 315, y: 490, label: 'Pampa' },
  pantanal:      { x: 225, y: 360, label: 'Pantanal' },
};

// Tooltip flutuante sobre o mapa
function Tooltip({ bioma, x, y }) {
  if (!bioma) return null;
  const b = BIOMAS[bioma];
  if (!b) return null;

  return (
    <g role="tooltip" aria-live="polite">
      <rect
        x={Math.min(x - 60, 340)} y={Math.max(y - 56, 10)}
        width={130} height={46}
        rx={8}
        fill="rgba(0,0,0,0.82)"
      />
      <text
        x={Math.min(x - 60, 340) + 65}
        y={Math.max(y - 56, 10) + 17}
        textAnchor="middle"
        fill="white"
        fontSize={12}
        fontWeight="bold"
      >
        {b.emoji} {b.nome}
      </text>
      <text
        x={Math.min(x - 60, 340) + 65}
        y={Math.max(y - 56, 10) + 33}
        textAnchor="middle"
        fill="rgba(255,255,255,0.75)"
        fontSize={10}
      >
        {b.clima}
      </text>
    </g>
  );
}

export const BrazilMap = memo(function BrazilMap({ onSelectBioma, biomaAtivo }) {
  const [hovered, setHovered] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const getFill = useCallback((bioma) => {
    const b = BIOMAS[bioma];
    if (!b) return '#ccc';
    const hex = b.corHex;
    if (!biomaAtivo) return hex + 'cc';
    if (biomaAtivo === bioma) return hex;
    return hex + '33';
  }, [biomaAtivo]);

  const getStroke = useCallback((bioma) => {
    if (biomaAtivo === bioma || hovered === bioma) return '#fff';
    return 'rgba(255,255,255,0.35)';
  }, [biomaAtivo, hovered]);

  const getStrokeWidth = useCallback((bioma) => {
    if (biomaAtivo === bioma) return 1.5;
    if (hovered === bioma) return 1;
    return 0.7;
  }, [biomaAtivo, hovered]);

  const handleMouseEnter = useCallback((bioma, cx, cy) => {
    setHovered(bioma);
    setTooltipPos({ x: cx, y: cy });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(null);
  }, []);

  const handleClick = useCallback((bioma) => {
    onSelectBioma(bioma === biomaAtivo ? null : bioma);
  }, [onSelectBioma, biomaAtivo]);

  const handleKeyDown = useCallback((e, bioma) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick(bioma);
    }
  }, [handleClick]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg
        viewBox="0 0 500 550"
        style={{ width: '100%', maxWidth: 480, cursor: 'pointer' }}
        role="img"
        aria-label="Mapa do Brasil com biomas. Clique em um estado para explorar o bioma."
      >
        <title>Mapa interativo dos Biomas Brasileiros</title>

        {BRAZIL_STATES.map((s) => (
          <path
            key={s.uf}
            d={s.d}
            fill={getFill(s.bioma)}
            stroke={getStroke(s.bioma)}
            strokeWidth={getStrokeWidth(s.bioma)}
            role="button"
            tabIndex={0}
            aria-label={`${s.estado} — bioma ${BIOMAS[s.bioma]?.nome ?? s.bioma}`}
            aria-pressed={biomaAtivo === s.bioma}
            style={{
              transition: 'fill 0.3s ease, stroke 0.2s ease',
              cursor: 'pointer',
              outline: 'none',
            }}
            onClick={() => handleClick(s.bioma)}
            onMouseEnter={() => handleMouseEnter(s.bioma, s.cx, s.cy)}
            onMouseLeave={handleMouseLeave}
            onKeyDown={(e) => handleKeyDown(e, s.bioma)}
            onFocus={() => handleMouseEnter(s.bioma, s.cx, s.cy)}
            onBlur={handleMouseLeave}
          />
        ))}

        {/* Siglas dos estados do bioma ativo */}
        {biomaAtivo && BRAZIL_STATES
          .filter(s => s.bioma === biomaAtivo)
          .map(s => (
            <text
              key={s.uf + '_lbl'}
              x={s.cx} y={s.cy + 4}
              textAnchor="middle"
              fill="white"
              fontSize={9}
              fontWeight="bold"
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {s.uf}
            </text>
          ))
        }

        {/* Labels dos biomas */}
        {Object.entries(LABEL_POS).map(([bioma, pos]) => {
          const show = !biomaAtivo || biomaAtivo === bioma || hovered === bioma;
          if (!show) return null;
          const b = BIOMAS[bioma];
          return (
            <g key={bioma} style={{ pointerEvents: 'none' }}>
              <rect
                x={pos.x - 52} y={pos.y - 12}
                width={104} height={18}
                rx={6}
                fill="rgba(0,0,0,0.6)"
              />
              <text
                x={pos.x} y={pos.y + 3}
                textAnchor="middle"
                fill="white"
                fontSize={10}
                fontWeight="bold"
              >
                {b?.emoji} {pos.label}
              </text>
            </g>
          );
        })}

        {/* Tooltip hover */}
        {hovered && !biomaAtivo && (
          <Tooltip bioma={hovered} x={tooltipPos.x} y={tooltipPos.y} />
        )}
      </svg>

      {/* Instrução */}
      <p style={{ color: '#666', fontSize: 12, marginTop: 4, textAlign: 'center' }}>
        👆 Clique num estado para explorar o bioma • Tecle Enter para navegar pelo teclado
      </p>

      {/* Legenda clicável */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        justifyContent: 'center',
        marginTop: 8,
      }}>
        {BIOMAS_LIST.map(b => (
          <button
            key={b.id}
            onClick={() => onSelectBioma(b.id === biomaAtivo ? null : b.id)}
            aria-pressed={biomaAtivo === b.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              background: biomaAtivo === b.id ? b.corClaraHex : '#f5f5f5',
              border: `2px solid ${biomaAtivo === b.id ? b.corHex : '#ddd'}`,
              borderRadius: 999,
              padding: '4px 10px',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: biomaAtivo === b.id ? 700 : 400,
              color: biomaAtivo === b.id ? b.corHex : '#555',
              transition: 'all 0.2s ease',
              minHeight: 32,
            }}
          >
            <span style={{
              width: 10, height: 10,
              borderRadius: '50%',
              background: b.corHex,
              display: 'inline-block',
              flexShrink: 0,
            }} />
            {b.emoji} {b.nome}
          </button>
        ))}
      </div>
    </div>
  );
});

