// Utilitários do Quiz
// Toda lógica de manipulação de questões fica aqui, fora dos componentes

// Embaralha um array sem modificar o original (Fisher-Yates)
export function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Embaralha as alternativas mantendo o rastreio da resposta correta
export function shuffleAlternativas(questao) {
  const alternativasIndexadas = questao.alternativas.map((alt, idx) => ({
    texto: alt,
    original: idx,
  }));
  const embaralhadas = shuffle(alternativasIndexadas);
  const novaCorreta = embaralhadas.findIndex(a => a.original === questao.respostaCorreta);

  return {
    ...questao,
    alternativas: embaralhadas.map(a => a.texto),
    respostaCorreta: novaCorreta,
  };
}

// Prepara o quiz: embaralha questões e alternativas
export function prepararQuiz(questoes, quantidade = 6) {
  const selecionadas = shuffle(questoes).slice(0, quantidade);
  return selecionadas.map(shuffleAlternativas);
}

// Calcula o resultado final do quiz
export function calcularResultado(questoes, respostas) {
  const acertos = questoes.filter((q, i) => respostas[i] === q.respostaCorreta).length;
  const total = questoes.length;
  const percentual = Math.round((acertos / total) * 100);

  return {
    acertos,
    total,
    percentual,
    aprovado: percentual >= 60,
    perfeito: percentual === 100,
  };
}

// Retorna a letra da alternativa (A, B, C, D)
export function letraAlternativa(index) {
  return ['A', 'B', 'C', 'D'][index] ?? '?';
}

