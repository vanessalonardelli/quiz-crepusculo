const perguntas = [
  {
    pergunta: 'Quem escreveu a saga Crepúsculo?',
    alternativas: ['J. K. Rowling', 'Stephenie Meyer', 'Suzanne Collins', 'Cassandra Clare'],
    correta: 1
  },
  {
    pergunta: 'Em qual cidade Bella morava antes de ir para Forks?',
    alternativas: ['Chicago', 'Los Angeles', 'Phoenix', 'Nova York'],
    correta: 2
  },
  {
    pergunta: 'Para qual cidade Bella se muda no início da saga?',
    alternativas: ['Seattle', 'Forks', 'Port Angeles', 'Phoenix'],
    correta: 1
  },
  {
    pergunta: 'Qual é a profissão de Charlie, pai de Bella?',
    alternativas: ['Médico', 'Professor', 'Pescador', 'Chefe de polícia'],
    correta: 3
  },
  {
    pergunta: 'De qual tribo é Jacob Black?',
    alternativas: ['Quileute', 'Cherokee', 'Apache', 'Navajo'],
    correta: 0
  },
  {
    pergunta: 'Qual é o dom de Edward Cullen?',
    alternativas: ['Ler mentes', 'Ver o futuro', 'Controlar emoções', 'Criar ilusões'],
    correta: 0
  },
  {
    pergunta: 'Em que ano Edward nasceu?',
    alternativas: ['1801', '1901', '1918', '1950'],
    correta: 1
  },
  {
    pergunta: 'Por que os Cullen se chamam de "vegetarianos"?',
    alternativas: ['Porque não comem carne', 'Porque só bebem sangue de animais', 'Porque vivem na floresta', 'Porque só se alimentam à noite'],
    correta: 1
  },
  {
    pergunta: 'O que acontece com a pele dos vampiros no sol?',
    alternativas: ['Vira pó', 'Fica invisível', 'Brilha', 'Fica vermelha'],
    correta: 2
  },
  {
    pergunta: 'Qual é a profissão de Carlisle Cullen?',
    alternativas: ['Professor', 'Policial', 'Médico', 'Advogado'],
    correta: 2
  },
  {
    pergunta: 'Qual é o dom de Alice Cullen?',
    alternativas: ['Ler mentes', 'Controlar emoções', 'Ver o futuro', 'Ficar invisível'],
    correta: 2
  },
  {
    pergunta: 'Qual é o dom de Jasper Hale?',
    alternativas: ['Ver o futuro', 'Ler mentes', 'Criar ilusões', 'Controlar emoções'],
    correta: 3
  },
  {
    pergunta: 'Que esporte os Cullen jogam durante as tempestades?',
    alternativas: ['Futebol', 'Beisebol', 'Basquete', 'Hóquei'],
    correta: 1
  },
  {
    pergunta: 'Qual vampiro caça Bella no primeiro livro?',
    alternativas: ['Laurent', 'Aro', 'James', 'Riley'],
    correta: 2
  },
  {
    pergunta: 'Qual é o segundo livro da saga?',
    alternativas: ['Eclipse', 'Amanhecer', 'Crepúsculo', 'Lua Nova'],
    correta: 3
  },
  {
    pergunta: 'Onde vivem os Volturi?',
    alternativas: ['Volterra, na Itália', 'Roma, na Itália', 'Paris, na França', 'Londres, na Inglaterra'],
    correta: 0
  },
  {
    pergunta: 'Por que Victoria quer se vingar de Bella e Edward?',
    alternativas: ['Porque Edward matou James, companheiro dela', 'Porque Bella roubou algo dela', 'Porque os Volturi mandaram', 'Porque Jacob a atacou'],
    correta: 0
  },
  {
    pergunta: 'Qual é o nome da filha de Bella e Edward?',
    alternativas: ['Rosalie', 'Renesmee', 'Esme', 'Leah'],
    correta: 1
  },
  {
    pergunta: 'Por quem Jacob tem o "imprinting"?',
    alternativas: ['Bella', 'Leah', 'Renesmee', 'Alice'],
    correta: 2
  },
  {
    pergunta: 'Quem interpreta Edward nos filmes?',
    alternativas: ['Taylor Lautner', 'Kellan Lutz', 'Jackson Rathbone', 'Robert Pattinson'],
    correta: 3
  }
];

const estado = {
  indiceAtual: 0,
  acertos: 0,
  respondeu: false
};

const telaInicio = document.querySelector('#tela-inicio');
const telaPergunta = document.querySelector('#tela-pergunta');
const telaFinal = document.querySelector('#tela-final');
const textoProgresso = document.querySelector('#progresso');
const textoPergunta = document.querySelector('#texto-pergunta');
const caixaAlternativas = document.querySelector('#alternativas');
const textoFeedback = document.querySelector('#feedback');
const textoPontuacao = document.querySelector('#pontuacao-final');
const textoMensagem = document.querySelector('#mensagem-final');
const botaoComecar = document.querySelector('#botao-comecar');
const botaoProxima = document.querySelector('#botao-proxima');
const botaoReiniciar = document.querySelector('#botao-reiniciar');

function mostrarTela(tela) {
  const telas = [telaInicio, telaPergunta, telaFinal];
  for (const t of telas) {
    t.classList.add('escondido');
  }
  tela.classList.remove('escondido');
}

function limparEfeitos() {
  document.body.classList.remove('olhar-volturi');
  telaPergunta.classList.remove('tremer');
  textoFeedback.classList.remove('feedback-acerto', 'feedback-erro');
}

function mostrarPergunta() {
  const atual = perguntas[estado.indiceAtual];
  estado.respondeu = false;
  limparEfeitos();

  textoProgresso.textContent = 'Pergunta ' + (estado.indiceAtual + 1) + ' de ' + perguntas.length;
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

  const atual = perguntas[estado.indiceAtual];

  if (indiceEscolhido === atual.correta) {
    estado.acertos++;
    efeitoAcerto(botao);
  } else {
    efeitoErro(botao);
  }

  travarAlternativas();
  botaoProxima.classList.remove('escondido');
}

function proximaPergunta() {
  estado.indiceAtual++;
  if (estado.indiceAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  limparEfeitos();
  mostrarTela(telaFinal);
  textoPontuacao.textContent = 'Você acertou ' + estado.acertos + ' de ' + perguntas.length + '.';

  if (estado.acertos >= 18) {
    textoMensagem.textContent = 'Você é um verdadeiro Cullen!';
  } else if (estado.acertos >= 12) {
    textoMensagem.textContent = 'Forks tem orgulho de você. Quase lá!';
  } else if (estado.acertos >= 6) {
    textoMensagem.textContent = 'Hora de reler os livros...';
  } else {
    textoMensagem.textContent = 'Os Volturi estão de olho em você.';
  }
}

function iniciarQuiz() {
  estado.indiceAtual = 0;
  estado.acertos = 0;
  mostrarTela(telaPergunta);
  mostrarPergunta();
}

botaoComecar.addEventListener('click', iniciarQuiz);
botaoProxima.addEventListener('click', proximaPergunta);
botaoReiniciar.addEventListener('click', iniciarQuiz);