import { useMemo } from 'react';
import { useGame } from '../../contexts/GameContext';
import { XPBar } from '../Layout/XPBar';
import { xpParaNivel } from '../../core/gameEngine';
import { CONQUISTAS } from '../../data/conquistas';
import { BIOMAS_LIST } from '../../data/biomas';

function StatCard({ emoji, valor, label, cor }) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 14,
        padding: '14px 12px',
        textAlign: 'center',
        border: `2px solid ${cor}22`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}
    >
      <div style={{ fontSize: 26, marginBottom: 4 }}>{emoji}</div>
      <div style={{ fontSize: 22, fontWeight: 900, color: cor, lineHeight: 1 }}>{valor}</div>
      <div style={{ fontSize: 11, color: '#888', marginTop: 4, fontWeight: 600 }}>{label}</div>
    </div>
  );
}

function BiomaProgresso({ bioma, visto, cardsVirado }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '8px 12px',
      background: visto ? bioma.corClaraHex : '#f5f5f5',
      borderRadius: 10,
      border: `1.5px solid ${visto ? bioma.corHex + '44' : '#e0e0e0'}`,
      transition: 'all 0.3s ease',
    }}>
      <span style={{ fontSize: 22 }}>{bioma.emoji}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: visto ? bioma.corHex : '#aaa' }}>
          {bioma.nome}
        </div>
        <div style={{ fontSize: 11, color: '#888' }}>
          {visto ? '✅ Explorado' : '🔒 Não visitado'}
          {cardsVirado ? ' • 🃏 Card visto' : ''}
        </div>
      </div>
      {visto && (
        <div style={{
          background: bioma.corHex,
          color: 'white',
          borderRadius: 999,
          padding: '2px 8px',
          fontSize: 10,
          fontWeight: 700,
        }}>
          +5 XP
        </div>
      )}
    </div>
  );
}

function ConquistaItem({ conquista, desbloqueada }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 12px',
      background: desbloqueada ? '#fff' : '#f9f9f9',
      borderRadius: 12,
      border: `1.5px solid ${desbloqueada ? '#1a5e2a44' : '#e0e0e0'}`,
      opacity: desbloqueada ? 1 : 0.55,
      transition: 'all 0.3s ease',
    }}>
      <span style={{ fontSize: 24, filter: desbloqueada ? 'none' : 'grayscale(1)' }}>
        {conquista.emoji}
      </span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: desbloqueada ? '#1a1a1a' : '#aaa' }}>
          {conquista.titulo}
        </div>
        <div style={{ fontSize: 11, color: '#888' }}>{conquista.descricao}</div>
      </div>
      <div style={{
        background: desbloqueada ? '#1a5e2a' : '#ccc',
        color: 'white',
        borderRadius: 999,
        padding: '2px 8px',
        fontSize: 10,
        fontWeight: 700,
      }}>
        {conquista.xp} XP
      </div>
    </div>
  );
}

// Gráfico SVG de acertos leve
function GraficoAcertos({ acertos, total }) {
  const pct = total > 0 ? Math.round((acertos / total) * 100) : 0;
  const raio = 36;
  const circunferencia = 2 * Math.PI * raio;
  const dash = (pct / 100) * circunferencia;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width="100" height="100" viewBox="0 0 100 100" aria-label={`${pct}% de acertos`}>
        <circle cx="50" cy="50" r={raio} fill="none" stroke="#e0e0e0" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={raio}
          fill="none"
          stroke={pct >= 80 ? '#1a5e2a' : pct >= 60 ? '#8B6914' : '#c0392b'}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circunferencia}`}
          strokeDashoffset={circunferencia / 4}
          style={{ transition: 'stroke-dasharray 0.8s ease' }}
        />
        <text x="50" y="46" textAnchor="middle" fontSize="18" fontWeight="900"
          fill={pct >= 80 ? '#1a5e2a' : pct >= 60 ? '#8B6914' : '#c0392b'}>
          {pct}%
        </text>
        <text x="50" y="62" textAnchor="middle" fontSize="10" fill="#888">acertos</text>
      </svg>
      <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
        {acertos} de {total} questões
      </div>
    </div>
  );
}

export function Dashboard() {
  const { state, derivado } = useGame();
  const {
    xp, nivel, sequencia, maiorSequencia,
    totalAcertos, totalQuestoes, quizzesCompletos,
    biomasVistos, cardsVirados, conquistasDesbloqueadas,
    ultimaAtividade,
  } = state;

  const ultimaAtividadeStr = useMemo(() => {
    if (!ultimaAtividade) return 'Nenhuma atividade ainda';
    const diff = Date.now() - ultimaAtividade;
    const min = Math.floor(diff / 60000);
    if (min < 1) return 'Agora há pouco';
    if (min < 60) return `Há ${min} minuto${min > 1 ? 's' : ''}`;
    const h = Math.floor(min / 60);
    if (h < 24) return `Há ${h} hora${h > 1 ? 's' : ''}`;
    return `Há ${Math.floor(h / 24)} dia(s)`;
  }, [ultimaAtividade]);

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>

      {/* XP e Nível */}
      <div style={{
        background: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}>
        <div style={{ fontSize: 13, color: '#888', marginBottom: 4 }}>Seu progresso</div>
        <XPBar />
      </div>

      {/* Stats rápidas */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 10,
        marginBottom: 16,
      }}>
        <StatCard emoji="⚡" valor={sequencia} label="SEQUÊNCIA" cor="#c0392b" />
        <StatCard emoji="🔥" valor={maiorSequencia} label="RECORDE" cor="#8B6914" />
        <StatCard emoji="🗺️" valor={biomasVistos.length} label="BIOMAS" cor="#1565c0" />
      </div>

      {/* Gráfico + Última atividade */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        marginBottom: 16,
      }}>
        <div style={{
          background: '#fff',
          borderRadius: 14,
          padding: 14,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <GraficoAcertos acertos={totalAcertos} total={totalQuestoes} />
        </div>
        <div style={{
          background: '#fff',
          borderRadius: 14,
          padding: 14,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
        }}>
          <div>
            <div style={{ fontSize: 11, color: '#888', fontWeight: 600 }}>QUIZZES</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#1a5e2a' }}>{quizzesCompletos}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#888', fontWeight: 600 }}>ÚLTIMA ATIVIDADE</div>
            <div style={{ fontSize: 12, color: '#555', marginTop: 2 }}>{ultimaAtividadeStr}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#888', fontWeight: 600 }}>CONQUISTAS</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#8B6914' }}>
              {conquistasDesbloqueadas.length}/{CONQUISTAS.length}
            </div>
          </div>
        </div>
      </div>

      {/* Biomas explorados */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#333', marginBottom: 8 }}>
          🗺️ Biomas explorados
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {BIOMAS_LIST.map(b => (
            <BiomaProgresso
              key={b.id}
              bioma={b}
              visto={biomasVistos.includes(b.id)}
              cardsVirado={cardsVirados.includes(b.id)}
            />
          ))}
        </div>
      </div>

      {/* Conquistas */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#333', marginBottom: 8 }}>
          🏆 Conquistas
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {CONQUISTAS.map(c => (
            <ConquistaItem
              key={c.id}
              conquista={c}
              desbloqueada={conquistasDesbloqueadas.includes(c.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

