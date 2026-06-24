// Banco de questões — Biomas Brasileiros
// Padrão: { id, bioma, pergunta, alternativas, respostaCorreta, explicacao, dificuldade }
// dificuldade: 'facil' | 'medio' | 'dificil'

export const QUESTOES = [
  {
    id: 1,
    bioma: 'cerrado',
    dificuldade: 'facil',
    pergunta: "Qual bioma brasileiro é conhecido como o 'berço das águas', pois abriga as nascentes da maioria dos rios do país?",
    alternativas: ['Amazônia', 'Cerrado', 'Pantanal', 'Mata Atlântica'],
    respostaCorreta: 1,
    explicacao: "O Cerrado é chamado de 'berço das águas' porque abriga as nascentes de importantes bacias hidrográficas brasileiras, como a do São Francisco, Paraná e Tocantins.",
  },
  {
    id: 2,
    bioma: 'mataAtlantica',
    dificuldade: 'facil',
    pergunta: 'Sobre a Mata Atlântica, é correto afirmar que:',
    alternativas: [
      'Cobre mais de 50% do território brasileiro atualmente',
      'É exclusiva do estado de São Paulo',
      'Restam menos de 15% de sua cobertura original',
      'Possui clima semiárido',
    ],
    respostaCorreta: 2,
    explicacao: 'A Mata Atlântica foi muito devastada pela ocupação humana. Hoje restam menos de 15% de sua cobertura original, tornando-a uma das florestas mais ameaçadas do planeta.',
  },
  {
    id: 3,
    bioma: 'caatinga',
    dificuldade: 'medio',
    pergunta: 'A Caatinga é o único bioma exclusivamente brasileiro. Qual característica NÃO pertence a ela?',
    alternativas: [
      'Vegetação adaptada à seca',
      'Presença de cactos e arbustos espinhosos',
      'Clima semiárido',
      'Grandes áreas alagadas e fauna aquática',
    ],
    respostaCorreta: 3,
    explicacao: 'Grandes áreas alagadas são características do Pantanal, não da Caatinga. A Caatinga tem clima semiárido, com vegetação seca e adaptada à escassez de água.',
  },
  {
    id: 4,
    bioma: 'pantanal',
    dificuldade: 'facil',
    pergunta: 'O Pantanal é reconhecido mundialmente por ser:',
    alternativas: [
      'A maior floresta tropical do mundo',
      'A maior planície inundável do mundo',
      'O bioma com maior altitude do Brasil',
      'O bioma exclusivo do Nordeste',
    ],
    respostaCorreta: 1,
    explicacao: 'O Pantanal é a maior planície inundável do mundo, localizado principalmente nos estados de Mato Grosso e Mato Grosso do Sul, com extensão também para Bolívia e Paraguai.',
  },
  {
    id: 5,
    bioma: 'pampa',
    dificuldade: 'facil',
    pergunta: 'Qual bioma é exclusivo do Rio Grande do Sul e tem grande importância para a atividade pecuária?',
    alternativas: ['Cerrado', 'Caatinga', 'Pantanal', 'Pampa'],
    respostaCorreta: 3,
    explicacao: 'O Pampa (ou Campos Sulinos) é o único bioma exclusivo do Rio Grande do Sul, caracterizado por campos naturais e gramíneas, sendo historicamente ligado à pecuária gaúcha.',
  },
  {
    id: 6,
    bioma: 'amazonia',
    dificuldade: 'facil',
    pergunta: 'A Amazônia se destaca principalmente por:',
    alternativas: [
      'Clima semiárido e vegetação espinhosa',
      'Ser o berço das águas do Brasil',
      'Possuir a maior biodiversidade do planeta',
      'Ter menos de 15% de cobertura original',
    ],
    respostaCorreta: 2,
    explicacao: 'A Amazônia abriga a maior biodiversidade do planeta, com milhões de espécies de animais, plantas e micro-organismos, muitas ainda não catalogadas pela ciência.',
  },
  {
    id: 7,
    bioma: 'caatinga',
    dificuldade: 'medio',
    pergunta: 'Qual das alternativas apresenta uma característica EXCLUSIVA da Caatinga em relação aos demais biomas brasileiros?',
    alternativas: [
      'Presença de rios perenes e caudalosos',
      'É o único bioma 100% brasileiro',
      'Possui as maiores árvores do Brasil',
      'Localiza-se inteiramente na região Sul',
    ],
    respostaCorreta: 1,
    explicacao: 'A Caatinga é o único bioma exclusivamente brasileiro, ou seja, não ocorre em nenhum outro país. Todos os outros biomas brasileiros têm extensões em países vizinhos.',
  },
  {
    id: 8,
    bioma: 'amazonia',
    dificuldade: 'medio',
    pergunta: 'O clima equatorial da Amazônia é caracterizado por:',
    alternativas: [
      'Temperaturas baixas e geadas frequentes',
      'Chuvas concentradas apenas no inverno',
      'Altas temperaturas e chuvas distribuídas o ano todo',
      'Longos períodos de seca com chuvas escassas',
    ],
    respostaCorreta: 2,
    explicacao: 'O clima equatorial é marcado por altas temperaturas (médias acima de 25°C) e chuvas abundantes e bem distribuídas ao longo do ano, o que favorece a enorme biodiversidade amazônica.',
  },
];

