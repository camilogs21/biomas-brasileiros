import { useState, useEffect, useCallback, useReducer, memo } from 'react';
import { useGame } from '../../contexts/GameContext';
import { QUESTOES } from '../../data/questoes';
import { BIOMAS } from '../../data/biomas';
import { prepararQuiz, calcularResultado, letraAlternativa } from '../../core/quizUtils';

// --- ESTADO DO QUIZ ---
const ESTADO_INICIAL = {
  questoes: [],
  atual: 0,
  respostas: {},
  respondeuAtual: false,
  finalizado: false,
  tempoInicio: null,
  tempoTotal: 0,
};

function quizReducer(state, action) {
  switch (action.type) {
    case 'INICIAR':
      return {
        ...ESTADO_INICIAL,
        questoes: prepararQuiz(QUESTOES, 6),
        tempoInicio: Date.now(),
      };
    case 'RESPONDER': {
      const { indice } = action.payload;
      return {
        ...state,
        respostas: { ...state.respostas, [state.atual]: indice },
        respondeuAtual: true,
      };
    }
    case 'PROXIMA':
      return {
        ...state,
        atual: state.atual + 1,
        respondeuAtual: false,
      };
    case 'FINALIZAR':
      return {
        ...state,
        finalizado: true,
        tempoTotal: Math.round((Date.now() - state.tempoInicio) / 1000),
      };
    case 'REINICIAR':
      return {
        ...ESTADO_INICIAL,
        questoes: prepararQuiz(QUESTOES, 6),
        tempoInicio: Date.now(),
      };
    default:
      return state;
  }
}

// --- COMPONENTE: ALTERNATIVA ---
const Alternativa = memo(function Alternativa({ texto, indice, estado, onClick }) {
  const letra = letraAlternativa(indice);

  const estilos = {
    neutro:  { bg: '#f5f5f5', border: '#ddd',     txt: '#333',     letraBg: '#ddd',     letraTxt: '#555' },
    correto: { bg: '#d4edda', border: '#1a5e2a',   txt: '#1a5e2a',  letraBg: '#1a5e2a',  letraTxt: '#fff' },
    errado:  { bg: '#fde8e6', border: '#c0392b',   txt: '#c0392b',  letraBg: '#c0392b',  letraTxt: '#fff' },
    destaque:{ bg: '#e8f5e9', border: '#2e7d32',   txt: '#1a5e2a',  letraBg: '#2e7d32',  letraTxt: '#fff' },
  };

  const s = estilos[estado] ?? estilos.neutro;

  return (
    <button
      onClick={() => onClick(indice)}
      disabled={estado !== 'neutro'}
      aria-label={`Alternativa ${letra}: ${texto}${estado === 'correto' ? ' — correta' : estado === 'errado' ? ' — incorreta' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        width: '100%',
        background: s.bg,
        border: `2px solid ${s.border}`,
        borderRadius: 10,
        padding: '12px 14px',
        marginBottom: 8,
        cursor: estado === 'neutro' ? 'pointer' : 'default',
        color: s.txt,
        fontSize: 14,
        textAlign: 'left',
        transition: 'all 0.2s ease',
        minHeight: 48,
        fontFamily: 'inherit',
      }}
    >
      <span style={{
        width: 28, height: 28,
        borderRadius: '50%',
        background: s.letraBg,
        color: s.letraTxt,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: 13,
        flexShrink: 0,
      }}>
        {letra}
      </span>
      <span style={{ flex: 1 }}>{texto}</span>
      {estado === 'correto' && <span aria-hidden="true">✅</span>}
      {estado === 'errado'  && <span aria-hidden="true">❌</span>}
    </button>
  );
});

// --- COMPONENTE: TELA DE RESULTADO ---
const TelaResultado = memo(function TelaResultado({ resultado, questoes, respostas, tempo, onReiniciar }) {
  const { acertos, total, percentual, perfeito } = resultado;
  const minutos = Math.floor(tempo / 60);
  const segundos = tempo % 60;
  const tempoStr = minutos > 0
    ? `${minutos}m ${segundos}s`
    : `${segundos}s`;

  const corPrincipal = perfeito ? '#1a5e2a' : percentual >= 60 ? '#8B6914' : '#c0392b';
  const emoji = perfeito ? '🏆' : percentual >= 60 ? '🎯' : '📚';
  const mensagem = perfeito
    ? 'Perfeito! Você domina os Biomas Brasileiros!'
    : percentual >= 60
    ? 'Bom resultado! Revise os biomas que errou.'
    : 'Continue estudando! Revise os cards e tente novamente.';

  return (
    <div style={{ animation: 'fadeIn 0.4s ease' }}>

      {/* Cabeçalho resultado */}
      <div style={{ textAlign: 'center', padding: '20px 0 16px' }}>
        <div style={{ fontSize: 56 }}>{emoji}</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: corPrincipal, margin: '8px 0 4px' }}>
          {acertos}/{total} acertos
        </div>
        <div style={{ fontSize: 14, color: '#555' }}>{mensagem}</div>
      </div>

      {/* Stats rápidas */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        gap: 10,
        marginBottom: 16,
      }}>
        {[
          { emoji: '✅', val: `${percentual}%`, label: 'APROVEIT.' },
          { emoji: '⏱️', val: tempoStr,         label: 'TEMPO' },
          { emoji: '🔥', val: acertos,           label: 'ACERTOS' },
        ].map(({ emoji: e, val, label }) => (
          <div key={label} style={{
            background: '#fff',
            borderRadius: 12,
            padding: '12px 8px',
            textAlign: 'center',
            border: '2px solid #e0e0e0',
          }}>
            <div style={{ fontSize: 20 }}>{e}</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: corPrincipal }}>{val}</div>
            <div style={{ fontSize: 10, color: '#888', fontWeight: 700 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Revisão das questões */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#333', marginBottom: 10 }}>
          📋 Revisão das questões
        </div>
        {questoes.map((q, i) => {
          const respostaAluno = respostas[i];
          const acertou = respostaAluno === q.respostaCorreta;
          const bioma = BIOMAS[q.bioma];
          return (
            <div key={q.id} style={{
              background: acertou ? '#d4edda' : '#fde8e6',
              border: `1.5px solid ${acertou ? '#1a5e2a44' : '#c0392b44'}`,
              borderRadius: 12,
              padding: '12px 14px',
              marginBottom: 8,
            }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{acertou ? '✅' : '❌'}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 4 }}>
                    {q.pergunta}
                  </div>
                  {!acertou && (
                    <div style={{ fontSize: 12, color: '#c0392b', marginBottom: 3 }}>
                      Sua resposta: {q.alternativas[respostaAluno] ?? '—'}
                    </div>
                  )}
                  <div style={{ fontSize: 12, color: '#1a5e2a', fontWeight: 700 }}>
                    ✅ {q.alternativas[q.respostaCorreta]}
                  </div>
                  <div style={{
                    fontSize: 11,
                    color: '#555',
                    marginTop: 6,
                    fontStyle: 'italic',
                    lineHeight: 1.5,
                  }}>
                    {q.explicacao}
                  </div>
                  {bioma && (
                    <div style={{
                      marginTop: 6,
                      display: 'inline-block',
                      background: bioma.corHex,
                      color: 'white',
                      borderRadius: 999,
                      padding: '2px 8px',
                      fontSize: 10,
                      fontWeight: 700,
                    }}>
                      {bioma.emoji} {bioma.nome}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Botão reiniciar */}
      <button
        onClick={onReiniciar}
        aria-label="Tentar novamente — iniciar novo quiz"
        style={{
          width: '100%',
          background: '#1a5e2a',
          color: 'white',
          border: 'none',
          borderRadius: 14,
          padding: '14px',
          fontSize: 15,
          fontWeight: 700,
          cursor: 'pointer',
          transition: 'opacity 0.2s',
        }}
        onMouseEnter={e => e.target.style.opacity = '0.88'}
        onMouseLeave={e => e.target.style.opacity = '1'}
      >
        🔄 Tentar Novamente
      </button>
    </div>
  );
});

// --- COMPONENTE PRINCIPAL ---
export function QuizV2() {
  const [state, dispatch] = useReducer(quizReducer, ESTADO_INICIAL, () => ({
    ...ESTADO_INICIAL,
    questoes: prepararQuiz(QUESTOES, 6),
    tempoInicio: Date.now(),
  }));

  const { acoes } = useGame();
  const { questoes, atual, respostas, respondeuAtual, finalizado, tempoTotal } = state;

  const questaoAtual = questoes[atual];
  const respostaAtual = respostas[atual];
  const acertouAtual = respostaAtual === questaoAtual?.respostaCorreta;

  const handleResposta = useCallback((indice) => {
    if (respondeuAtual || !questaoAtual) return;
    dispatch({ type: 'RESPONDER', payload: { indice } });
    if (indice === questaoAtual.respostaCorreta) acoes.registrarAcerto();
    else acoes.registrarErro();
  }, [respondeuAtual, questaoAtual, acoes]);

  const handleProxima = useCallback(() => {
    if (atual < questoes.length - 1) {
      dispatch({ type: 'PROXIMA' });
    } else {
      const resultado = calcularResultado(questoes, respostas);
      acoes.registrarQuizCompleto(resultado.perfeito);
      dispatch({ type: 'FINALIZAR' });
    }
  }, [atual, questoes, respostas, acoes]);

  const handleReiniciar = useCallback(() => {
    dispatch({ type: 'REINICIAR' });
  }, []);

  if (!questaoAtual && !finalizado) return null;

  if (finalizado) {
    const resultado = calcularResultado(questoes, respostas);
    return (
      <TelaResultado
        resultado={resultado}
        questoes={questoes}
        respostas={respostas}
        tempo={tempoTotal}
        onReiniciar={handleReiniciar}
      />
    );
  }

  const acertos = Object.keys(respostas).filter(
    i => respostas[i] === questoes[i]?.respostaCorreta
  ).length;

  const progresso = ((atual) / questoes.length) * 100;

  return (
    <div role="main" aria-label="Quiz sobre Biomas Brasileiros">

      {/* Cabeçalho do quiz */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
      }}>
        <span style={{ fontSize: 13, color: '#666' }}>
          Questão {atual + 1} de {questoes.length}
        </span>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {questaoAtual.bioma && BIOMAS[questaoAtual.bioma] && (
            <span style={{
              background: BIOMAS[questaoAtual.bioma].corHex + '22',
              color: BIOMAS[questaoAtual.bioma].corHex,
              border: `1px solid ${BIOMAS[questaoAtual.bioma].corHex}44`,
              borderRadius: 999,
              padding: '2px 8px',
              fontSize: 11,
              fontWeight: 700,
            }}>
              {BIOMAS[questaoAtual.bioma].emoji} {BIOMAS[questaoAtual.bioma].nome}
            </span>
          )}
          <span style={{ fontSize: 13, color: '#1a5e2a', fontWeight: 700 }}>
            ✅ {acertos}
          </span>
        </div>
      </div>

      {/* Barra de progresso */}
      <div
        role="progressbar"
        aria-valuenow={atual + 1}
        aria-valuemin={1}
        aria-valuemax={questoes.length}
        aria-label={`Questão ${atual + 1} de ${questoes.length}`}
        style={{
          background: '#e0e0e0',
          borderRadius: 999,
          height: 6,
          marginBottom: 18,
          overflow: 'hidden',
        }}
      >
        <div style={{
          background: '#1a5e2a',
          height: 6,
          borderRadius: 999,
          width: `${progresso}%`,
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Enunciado */}
      <div
        aria-live="polite"
        style={{
          background: '#f8fffe',
          border: '2px solid #c8e6c9',
          borderRadius: 14,
          padding: '16px 18px',
          marginBottom: 14,
          fontSize: 15,
          lineHeight: 1.6,
          color: '#1a1a1a',
          fontWeight: 500,
          animation: 'fadeIn 0.25s ease',
        }}
      >
        {questaoAtual.pergunta}
      </div>

      {/* Alternativas */}
      <div role="radiogroup" aria-label="Alternativas da questão">
        {questaoAtual.alternativas.map((alt, idx) => {
          let estado = 'neutro';
          if (respondeuAtual) {
            if (idx === questaoAtual.respostaCorreta) estado = 'correto';
            else if (idx === respostaAtual) estado = 'errado';
          }
          return (
            <Alternativa
              key={idx}
              texto={alt}
              indice={idx}
              estado={estado}
              onClick={handleResposta}
            />
          );
        })}
      </div>

      {/* Explicação */}
      {respondeuAtual && (
        <div
          role="status"
          aria-live="polite"
          style={{
            background: acertouAtual ? '#d4edda' : '#fff3cd',
            border: `2px solid ${acertouAtual ? '#1a5e2a' : '#8B6914'}`,
            borderRadius: 12,
            padding: 14,
            marginTop: 10,
            fontSize: 13,
            color: '#333',
            lineHeight: 1.6,
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <strong>{acertouAtual ? '✅ Correto! ' : '💡 Explicação: '}</strong>
          {questaoAtual.explicacao}
        </div>
      )}

      {/* Botão próxima */}
      {respondeuAtual && (
        <button
          onClick={handleProxima}
          aria-label={atual < questoes.length - 1 ? 'Próxima questão' : 'Ver resultado final'}
          style={{
            width: '100%',
            marginTop: 14,
            background: '#1a5e2a',
            color: 'white',
            border: 'none',
            borderRadius: 14,
            padding: '14px',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'opacity 0.2s',
            animation: 'fadeIn 0.2s ease',
            fontFamily: 'inherit',
          }}
          onMouseEnter={e => e.target.style.opacity = '0.88'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >
          {atual < questoes.length - 1 ? 'Próxima questão →' : 'Ver resultado 🏆'}
        </button>
      )}
    </div>
  );
}

