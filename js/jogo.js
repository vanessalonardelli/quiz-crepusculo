const fases = [
  {
    nome: 'Crepúsculo',
    classe: 'fase-crepusculo',
    perguntas: [
      {
        pergunta: 'Para qual cidade Bella se muda no início de Crepúsculo?',
        alternativas: ['Seattle', 'Forks', 'Port Angeles', 'Phoenix'],
        correta: 1
      },
      {
        pergunta: 'Qual é o dom de Edward, que não funciona com Bella?',
        alternativas: ['Ver o futuro', 'Controlar emoções', 'Ler mentes', 'Criar ilusões'],
        correta: 2
      },
      {
        pergunta: 'O que acontece com a pele de Edward quando ele aparece no sol, na clareira?',
        alternativas: ['Brilha', 'Vira pó', 'Fica invisível', 'Fica vermelha'],
        correta: 0
      },
      {
        pergunta: 'Que esporte os Cullen jogam durante a tempestade?',
        alternativas: ['Futebol', 'Basquete', 'Hóquei', 'Beisebol'],
        correta: 3
      },
      {
        pergunta: 'Qual vampiro começa a caçar Bella em Crepúsculo?',
        alternativas: ['Laurent', 'James', 'Aro', 'Riley'],
        correta: 1
      }
    ]
  },
  {
    nome: 'Lua Nova',
    classe: 'fase-lua-nova',
    perguntas: [
      {
        pergunta: 'O que acontece no aniversário de 18 anos de Bella?',
        alternativas: ['Ela corta o dedo e Jasper tenta atacá-la', 'Edward a pede em casamento', 'Ela conhece os Volturi', 'Jacob se transforma em lobo'],
        correta: 0
      },
      {
        pergunta: 'Quem ajuda Bella a consertar as motos?',
        alternativas: ['Mike', 'Charlie', 'Jacob', 'Emmett'],
        correta: 2
      },
      {
        pergunta: 'Qual é o segredo de Jacob revelado em Lua Nova?',
        alternativas: ['Ele é um vampiro', 'Ele lê mentes', 'Ele é parente dos Cullen', 'Ele se transforma em lobo'],
        correta: 3
      },
      {
        pergunta: 'Para qual cidade Bella e Alice viajam para salvar Edward?',
        alternativas: ['Roma', 'Volterra', 'Florença', 'Veneza'],
        correta: 1
      },
      {
        pergunta: 'Qual dos Volturi consegue ler todos os pensamentos de alguém pelo toque?',
        alternativas: ['Aro', 'Caius', 'Marcus', 'Demetri'],
        correta: 0
      }
    ]
  },
  {
    nome: 'Eclipse',
    classe: 'fase-eclipse',
    perguntas: [
      {
        pergunta: 'Quem cria o exército de vampiros recém-criados?',
        alternativas: ['Os Volturi', 'Laurent', 'Victoria', 'Jane'],
        correta: 2
      },
      {
        pergunta: 'Qual recém-criado Victoria usa para comandar o exército?',
        alternativas: ['James', 'Riley', 'Felix', 'Alec'],
        correta: 1
      },
      {
        pergunta: 'Com quem os Cullen se unem para enfrentar o exército de Victoria?',
        alternativas: ['Os Volturi', 'Os nômades', 'O clã de Denali', 'Os lobos Quileute'],
        correta: 3
      },
      {
        pergunta: 'O que Edward pede a Bella em Eclipse?',
        alternativas: ['Que ela se case com ele', 'Que ela se mude para a Itália', 'Que ela vire vampira logo', 'Que ela se afaste de Charlie'],
        correta: 0
      },
      {
        pergunta: 'Quem derrota Victoria na batalha?',
        alternativas: ['Jacob', 'Alice', 'Carlisle', 'Edward'],
        correta: 3
      }
    ]
  },
  {
    nome: 'Amanhecer',
    classe: 'fase-amanhecer',
    perguntas: [
      {
        pergunta: 'Onde Bella e Edward passam a lua de mel?',
        alternativas: ['Em Paris', 'Na Ilha Esme', 'Em Volterra', 'No Alasca'],
        correta: 1
      },
      {
        pergunta: 'Qual é o nome da filha de Bella e Edward?',
        alternativas: ['Rosalie', 'Leah', 'Renesmee', 'Esme'],
        correta: 2
      },
      {
        pergunta: 'Por quem Jacob tem o "imprinting"?',
        alternativas: ['Renesmee', 'Bella', 'Leah', 'Alice'],
        correta: 0
      },
      {
        pergunta: 'Qual é o dom de Bella depois que vira vampira?',
        alternativas: ['Ver o futuro', 'Ler mentes', 'Controlar emoções', 'Um escudo que protege a mente'],
        correta: 3
      },
      {
        pergunta: 'Por que os Volturi vão atrás dos Cullen?',
        alternativas: ['Porque Bella fugiu de Volterra', 'Porque acham que Renesmee é uma criança imortal', 'Porque Edward desafiou Aro', 'Porque os lobos atacaram um Volturi'],
        correta: 1
      }
    ]
  }
];

const estado = {
  faseAtual: 0,
  perguntaAtual: 0,
  acertosFase: [],
  respondeu: false
};

const telaInicio = document.querySelector('#tela-inicio');
const telaPergunta = document.querySelector('#tela-pergunta');
const telaFase = document.querySelector('#tela-fase');
const telaFinal = document.querySelector('#tela-final');
const textoProgresso = document.querySelector('#progresso');
const textoPergunta = document.querySelector('#texto-pergunta');
const caixaAlternativas = document.querySelector('#alternativas');
const textoFeedback = document.querySelector('#feedback');
const tituloFase = document.querySelector('#titulo-fase');
const resultadoFase = document.querySelector('#resultado-fase');
const anuncioFase = document.querySelector('#anuncio-fase');
const textoPontuacao = document.querySelector('#pontuacao-final');
const textoMensagem = document.querySelector('#mensagem-final');
const listaResumo = document.querySelector('#resumo-fases');
const botaoComecar = document.querySelector('#botao-comecar');
const botaoProxima = document.querySelector('#botao-proxima');
const botaoContinuar = document.querySelector('#botao-continuar');
const botaoReiniciar = document.querySelector('#botao-reiniciar');

function mostrarTela(tela) {
  const telas = [telaInicio, telaPergunta, telaFase, telaFinal];
  for (const t of telas) {
    t.classList.add('escondido');
  }
  tela.classList.remove('escondido');
}

function mudarCenario(indiceFase) {
  for (const fase of fases) {
    document.body.classList.remove(fase.classe);
  }
  document.body.classList.add(fases[indiceFase].classe);
}

function limparEfeitos() {
  document.body.classList.remove('olhar-volturi');
  telaPergunta.classList.remove('tremer');
  textoFeedback.classList.remove('feedback-acerto', 'feedback-erro');
}

function mostrarPergunta() {
  const fase = fases[estado.faseAtual];
  const atual = fase.perguntas[estado.perguntaAtual];
  estado.respondeu = false;
  limparEfeitos();

  textoProgresso.textContent = 'Fase ' + (estado.faseAtual + 1) + ': ' + fase.nome + ' · Pergunta ' + (estado.perguntaAtual + 1) + ' de ' + fase.perguntas.length;
  textoPergunta.textContent = atual.pergunta;
  textoFeedback.textContent = '';
  botaoProxima.classList.add('escondido');
  caixaAlternativas.innerHTML = '';

  for (let i = 0; i < atual.alternativas.length; i++) {
    const botao = document.createElement('button');
    botao.textContent = atual.alternativas[i];
    botao.classList.add('alternativa');
    botao.addEventListener('click', function () {
      responder(i, botao);
    });
    caixaAlternativas.appendChild(botao);
  }
}

function travarAlternativas() {
  const botoes = caixaAlternativas.querySelectorAll('.alternativa');
  for (const botao of botoes) {
    botao.disabled = true;
  }
}

function efeitoAcerto(botao) {
  botao.classList.add('correta', 'brilho');
  textoFeedback.textContent = 'Acertou!';
  textoFeedback.classList.add('feedback-acerto');
}

function efeitoErro(botao) {
  botao.classList.add('errada');
  document.body.classList.add('olhar-volturi');
  telaPergunta.classList.add('tremer');
  textoFeedback.textContent = 'Errou!';
  textoFeedback.classList.add('feedback-erro');
}

function responder(indiceEscolhido, botao) {
  if (estado.respondeu) {
    return;
  }
  estado.respondeu = true;

  const atual = fases[estado.faseAtual].perguntas[estado.perguntaAtual];

  if (indiceEscolhido === atual.correta) {
    estado.acertosFase[estado.faseAtual]++;
    efeitoAcerto(botao);
  } else {
    efeitoErro(botao);
  }

  travarAlternativas();
  botaoProxima.classList.remove('escondido');
}

function proximaPergunta() {
  estado.perguntaAtual++;
  const fase = fases[estado.faseAtual];

  if (estado.perguntaAtual < fase.perguntas.length) {
    mostrarPergunta();
  } else if (estado.faseAtual < fases.length - 1) {
    mostrarFimDeFase();
  } else {
    mostrarResultado();
  }
}

function mostrarFimDeFase() {
  const fase = fases[estado.faseAtual];
  const proxima = fases[estado.faseAtual + 1];
  limparEfeitos();
  mostrarTela(telaFase);

  tituloFase.textContent = fase.nome + ' concluído!';
  resultadoFase.textContent = 'Você acertou ' + estado.acertosFase[estado.faseAtual] + ' de ' + fase.perguntas.length + '.';
  anuncioFase.textContent = 'Próxima fase: ' + proxima.nome;
}

function avancarFase() {
  estado.faseAtual++;
  estado.perguntaAtual = 0;
  mudarCenario(estado.faseAtual);
  mostrarTela(telaPergunta);
  mostrarPergunta();
}

function contarTotal() {
  let acertos = 0;
  let perguntas = 0;
  for (let i = 0; i < fases.length; i++) {
    acertos += estado.acertosFase[i];
    perguntas += fases[i].perguntas.length;
  }
  return { acertos: acertos, perguntas: perguntas };
}

function mostrarResultado() {
  limparEfeitos();
  mostrarTela(telaFinal);

  const total = contarTotal();
  textoPontuacao.textContent = 'Você acertou ' + total.acertos + ' de ' + total.perguntas + '.';

  if (total.acertos >= 18) {
    textoMensagem.textContent = 'Você é um verdadeiro Cullen!';
  } else if (total.acertos >= 12) {
    textoMensagem.textContent = 'Forks tem orgulho de você. Quase lá!';
  } else if (total.acertos >= 6) {
    textoMensagem.textContent = 'Hora de reler os livros...';
  } else {
    textoMensagem.textContent = 'Os Volturi estão de olho em você.';
  }

  listaResumo.innerHTML = '';
  for (let i = 0; i < fases.length; i++) {
    const item = document.createElement('li');
    item.textContent = fases[i].nome + ': ' + estado.acertosFase[i] + ' de ' + fases[i].perguntas.length;
    listaResumo.appendChild(item);
  }
}

function iniciarQuiz() {
  estado.faseAtual = 0;
  estado.perguntaAtual = 0;
  estado.acertosFase = [];
  for (let i = 0; i < fases.length; i++) {
    estado.acertosFase.push(0);
  }

  mudarCenario(0);
  mostrarTela(telaPergunta);
  mostrarPergunta();
}

botaoComecar.addEventListener('click', iniciarQuiz);
botaoProxima.addEventListener('click', proximaPergunta);
botaoContinuar.addEventListener('click', avancarFase);
botaoReiniciar.addEventListener('click', iniciarQuiz);