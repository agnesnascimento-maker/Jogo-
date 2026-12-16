// lista dos 32 personagens
var avatares = [
  { nome: "Homem-Aranha", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=SpiderMan&backgroundColor=e63946" },
  { nome: "Miles Morales", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=MilesMorales&backgroundColor=111827" },
  { nome: "Gwen Stacy", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=SpiderGwen&backgroundColor=ec4899" },
  { nome: "Homem de Ferro", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=IronMan&backgroundColor=b91c1c" },
  { nome: "Capitão América", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=CapAmerica&backgroundColor=1d4ed8" },
  { nome: "Thor", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Thor&backgroundColor=0284c7" },
  { nome: "Hulk", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Hulk&backgroundColor=15803d" },
  { nome: "Viúva Negra", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=BlackWidow&backgroundColor=1f2937" },
  { nome: "Pantera Negra", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=BlackPanther&backgroundColor=312e81" },
  { nome: "Feiticeira", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Wanda&backgroundColor=991b1b" },
  { nome: "Deadpool", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Deadpool&backgroundColor=7f1d1d" },
  { nome: "Mickey", foto: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Mickey&backgroundColor=ffb703" },
  { nome: "Elsa", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Elsa&backgroundColor=38bdf8" },
  { nome: "Stitch", foto: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Stitch&backgroundColor=2563eb" },
  { nome: "Simba", foto: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Simba&backgroundColor=d97706" },
  { nome: "Moana", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Moana&backgroundColor=0d9488" },
  { nome: "Buzz", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Buzz&backgroundColor=65a30d" },
  { nome: "Woody", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Woody&backgroundColor=ca8a04" },
  { nome: "Mulan", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Mulan&backgroundColor=e11d48" },
  { nome: "Aladdin", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Aladdin&backgroundColor=7c3aed" },
  { nome: "Malévola", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Malevola&backgroundColor=581c87" },
  { nome: "McQueen", foto: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=McQueen&backgroundColor=ef4444" },
  { nome: "Eleven", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Eleven&backgroundColor=db2777" },
  { nome: "Mike", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Mike&backgroundColor=1e40af" },
  { nome: "Dustin", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Dustin&backgroundColor=047857" },
  { nome: "Lucas", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Lucas&backgroundColor=b45309" },
  { nome: "Will", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Will&backgroundColor=4f46e5" },
  { nome: "Max", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Max&backgroundColor=ea580c" },
  { nome: "Steve", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Steve&backgroundColor=0369a1" },
  { nome: "Eddie", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Eddie&backgroundColor=111827" },
  { nome: "Hopper", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Hopper&backgroundColor=78350f" },
  { nome: "Vecna", foto: "https://api.dicebear.com/9.x/adventurer/svg?seed=Vecna&backgroundColor=450a0a" }
];

// perguntas de projetos de software
var perguntas = [
  { p: "1. O que é um Projeto de Software?", opcoes: ["Um esforço temporário para criar um sistema único", "Uma tarefa repetitiva sem fim", "Apenas compra de computadores", "Um arquivo de texto"], certa: 0 },
  { p: "2. No Scrum, quem cuida da lista de prioridades (Product Backlog)?", opcoes: ["Scrum Master", "Product Owner (PO)", "Estagiário", "Cliente"], certa: 1 },
  { p: "3. Quanto tempo dura uma reunião diária (Daily Scrum)?", opcoes: ["2 horas", "45 minutos", "15 minutos", "1 dia"], certa: 2 },
  { p: "4. Qual método usa colunas 'A Fazer', 'Fazendo' e 'Feito'?", opcoes: ["Cascata", "Kanban", "Excel", "Word"], certa: 1 },
  { p: "5. O que é um Requisito Funcional?", opcoes: ["A cor da parede", "Uma função que o sistema deve fazer (ex: login)", "O preço da internet", "A marca do monitor"], certa: 1 },
  { p: "6. Qual destes é um Requisito Não Funcional?", opcoes: ["Cadastrar aluno", "O site deve carregar em menos de 2 segundos", "Gerar boleto", "Enviar e-mail"], certa: 1 },
  { p: "7. No modelo Cascata, como as fases acontecem?", opcoes: ["Uma depois que a outra termina", "Tudo misturado", "De trás para frente", "Só no domingo"], certa: 0 },
  { p: "8. O que significa MVP?", opcoes: ["Melhor Vídeo Pronto", "Produto Mínimo Viável", "Memória Virtual", "Manual de Vendas"], certa: 1 },
  { p: "9. Quem são os Stakeholders?", opcoes: ["Só os programadores", "Todas as pessoas interessadas no projeto", "Só os concorrentes", "Os cabos de rede"], certa: 1 },
  { p: "10. Para que serve o Git?", opcoes: ["Editar fotos", "Controlar versões do código em equipe", "Criar planilhas", "Fazer chamadas"], certa: 1 },
  { p: "11. O que é o Escopo de um projeto?", opcoes: ["Tudo o que precisa ser entregue no projeto", "O nome da empresa", "O salário da equipe", "O horário de almoço"], certa: 0 },
  { p: "12. O que é uma Sprint no Scrum?", opcoes: ["Uma corrida", "Um ciclo curto de trabalho (1 a 4 semanas)", "Um erro no código", "O fim da empresa"], certa: 1 },
  { p: "13. Quem ajuda a equipe a seguir o Scrum e tira obstáculos?", opcoes: ["Scrum Master", "Product Owner", "Diretor", "Vendedor"], certa: 0 },
  { p: "14. O que é uma História de Usuário?", opcoes: ["Biografia do dev", "Descrição simples do que o usuário precisa", "Um livro", "Um contrato"], certa: 1 },
  { p: "15. Qual a tripla restrição de projetos?", opcoes: ["HTML, CSS e JS", "Escopo, Tempo e Custo", "Teclado, Mouse e Tela", "Manhã, Tarde e Noite"], certa: 1 },
  { p: "16. O que é um Protótipo?", opcoes: ["Sistema final", "Modelo visual inicial das telas", "Um vírus", "Um banco de dados"], certa: 1 },
  { p: "17. Para que serve a Sprint Retrospective?", opcoes: ["Demitir pessoas", "Ver o que foi bom e o que melhorar na equipe", "Cobrar o cliente", "Formatar o PC"], certa: 1 },
  { p: "18. O que é um Bug?", opcoes: ["Uma falha ou erro no sistema", "Uma função nova", "Um elogio", "Um servidor"], certa: 0 },
  { p: "19. O que é o Cronograma?", opcoes: ["Lista de senhas", "Planejamento das datas e prazos", "Código HTML", "Foto de perfil"], certa: 1 },
  { p: "20. Por que testamos o software?", opcoes: ["Para gastar tempo", "Para achar erros e garantir que funciona", "Para apagar o código", "Porque sim"], certa: 1 }
];

var nomeJogador = "";
var fotoJogador = "";
var faseAtual = 0;
var pontos = 0;
var listaJogadores = [];

window.onload = function() {
  carregarAvatares();
  carregarDadosSalvos();
  ativarBotoes();
};

function carregarAvatares() {
  var grade = document.getElementById("gradeAvatares");
  grade.innerHTML = "";

  for (var i = 0; i < avatares.length; i++) {
    var card = document.createElement("div");
    card.className = "card-avatar";
    card.innerHTML = '<img src="' + avatares[i].foto + '"><span>' + avatares[i].nome + '</span>';
    card.setAttribute("data-index", i);

    card.onclick = function() {
      var todos = document.querySelectorAll(".card-avatar");
      for (var j = 0; j < todos.length; j++) {
        todos[j].classList.remove("selecionado");
      }
      this.classList.add("selecionado");

      var num = this.getAttribute("data-index");
      fotoJogador = avatares[num].foto;
      document.getElementById("nomeAvatarEscolhido").innerText = avatares[num].nome;
    };

    grade.appendChild(card);
  }
}

function mostrarTela(id) {
  var telas = document.querySelectorAll(".tela");
  for (var i = 0; i < telas.length; i++) {
    telas[i].classList.remove("ativa");
  }
  document.getElementById(id).classList.add("ativa");
}

function ativarBotoes() {
  document.getElementById("btnComecar").onclick = function() {
    var nome = document.getElementById("inputNome").value;
    if (nome == "" || fotoJogador == "") {
      alert("Digite seu nome e escolha uma foto!");
      return;
    }

    nomeJogador = nome;
    faseAtual = 0;
    pontos = 0;

    salvarProgresso();
    mostrarTela("telaJogo");
    mostrarPergunta();
  };

  document.getElementById("btnAdmin").onclick = function() {
    mostrarTela("telaLoginAdmin");
  };

  document.getElementById("btnVoltarAdmin").onclick = function() {
    mostrarTela("telaEntrada");
  };

  // senha do professor é 1234
  document.getElementById("btnEntrarAdmin").onclick = function() {
    var tipo = document.getElementById("selectUsuario").value;
    var senha = document.getElementById("inputSenha").value;

    if (senha == "1234") {
      document.getElementById("textoAdminLogado").innerText = "Logado como: " + tipo;
      mostrarTela("telaPainelAdmin");
      atualizarTabelaAdmin();
    } else {
      alert("Senha incorreta!");
    }
  };

  document.getElementById("btnSairPainel").onclick = function() {
    mostrarTela("telaEntrada");
  };

  document.getElementById("btnZerarTudo").onclick = function() {
    limparBanco();
    listaJogadores = [];
    atualizarTabelaAdmin();
    atualizarRanking();
    alert("Dados apagados!");
  };

  document.getElementById("btnMusica").onclick = function() {
    tocarSomVitoria();
  };

  document.getElementById("btnInicio").onclick = function() {
    mostrarTela("telaEntrada");
  };
}

function mostrarPergunta() {
  var q = perguntas[faseAtual];
  document.getElementById("textoFase").innerText = "FASE " + (faseAtual + 1) + " / 20";
  document.getElementById("textoPontos").innerText = pontos + " PTS";
  document.getElementById("textoPergunta").innerText = q.p;
  document.getElementById("mensagemFeedback").innerText = "";

  var caixa = document.getElementById("listaOpcoes");
  caixa.innerHTML = "";

  for (var i = 0; i < q.opcoes.length; i++) {
    var btn = document.createElement("button");
    btn.className = "btn-opcao";
    btn.innerText = q.opcoes[i];
    btn.setAttribute("data-opcao", i);

    btn.onclick = function() {
      var resp = this.getAttribute("data-opcao");
      verificarResposta(resp, this);
    };

    caixa.appendChild(btn);
  }
}

function verificarResposta(resp, botao) {
  var q = perguntas[faseAtual];
  var botoes = document.querySelectorAll(".btn-opcao");

  for (var i = 0; i < botoes.length; i++) {
    botoes[i].disabled = true;
  }

  var msg = document.getElementById("mensagemFeedback");

  if (resp == q.certa) {
    botao.classList.add("certa");
    pontos = pontos + 100;
    msg.style.color = "#10b981";
    msg.innerText = "Acertou! +100 pontos";
  } else {
    botao.classList.add("errada");
    botoes[q.certa].classList.add("certa");
    msg.style.color = "#e63946";
    msg.innerText = "Errou!";
  }

  document.getElementById("textoPontos").innerText = pontos + " PTS";
  salvarProgresso();

  setTimeout(function() {
    faseAtual = faseAtual + 1;
    if (faseAtual < 20) {
      mostrarPergunta();
    } else {
      mostrarPodio();
    }
  }, 1000);
}

function carregarDadosSalvos() {
  listaJogadores = buscarDoBanco();
  atualizarRanking();
}

function salvarProgresso() {
  var achou = false;
  for (var i = 0; i < listaJogadores.length; i++) {
    if (listaJogadores[i].nome == nomeJogador) {
      listaJogadores[i].fase = faseAtual + 1;
      listaJogadores[i].pontos = pontos;
      achou = true;
    }
  }

  if (achou == false) {
    listaJogadores.push({
      nome: nomeJogador,
      foto: fotoJogador,
      fase: faseAtual + 1,
      pontos: pontos
    });
  }

  // ordena quem tem mais pontos para ficar em cima
  for (var i = 0; i < listaJogadores.length; i++) {
    for (var j = i + 1; j < listaJogadores.length; j++) {
      if (listaJogadores[j].pontos > listaJogadores[i].pontos) {
        var temp = listaJogadores[i];
        listaJogadores[i] = listaJogadores[j];
        listaJogadores[j] = temp;
      }
    }
  }

  salvarNoBanco(listaJogadores);
  atualizarRanking();
}

function atualizarRanking() {
  var lista = document.getElementById("listaRanking");
  lista.innerHTML = "";

  for (var i = 0; i < listaJogadores.length; i++) {
    var jog = listaJogadores[i];
    var destaque = "";
    if (i == 0) {
      destaque = " lider";
    }

    lista.innerHTML +=
      '<div class="item-ranking' + destaque + '">' +
        '<strong>' + (i + 1) + 'º</strong>' +
        '<img src="' + jog.foto + '">' +
        '<div class="info-jogador">' +
          '<strong>' + jog.nome + '</strong>' +
          '<small>Fase ' + jog.fase + '/20</small>' +
        '</div>' +
        '<span class="pontos-jogador">' + jog.pontos + ' pts</span>' +
      '</div>';
  }
}

function atualizarTabelaAdmin() {
  var corpo = document.getElementById("corpoTabelaAdmin");
  corpo.innerHTML = "";

  for (var i = 0; i < listaJogadores.length; i++) {
    var jog = listaJogadores[i];
    corpo.innerHTML +=
      '<tr>' +
        '<td>' + (i + 1) + 'º</td>' +
        '<td>' + jog.nome + '</td>' +
        '<td>Fase ' + jog.fase + '/20</td>' +
        '<td>' + jog.pontos + ' pts</td>' +
      '</tr>';
  }
}

function mostrarPodio() {
  mostrarTela("telaPodio");

  if (listaJogadores[0]) {
    document.getElementById("nome1").innerText = listaJogadores[0].nome;
    document.getElementById("pts1").innerText = listaJogadores[0].pontos + " pts";
    document.getElementById("img1").src = listaJogadores[0].foto;
    document.getElementById("mensagemCampea").innerText =
      "PARABÉNS " + listaJogadores[0].nome + "! 1º LUGAR COM " + listaJogadores[0].pontos + " PONTOS!";
  }

  if (listaJogadores[1]) {
    document.getElementById("nome2").innerText = listaJogadores[1].nome;
    document.getElementById("pts2").innerText = listaJogadores[1].pontos + " pts";
    document.getElementById("img2").src = listaJogadores[1].foto;
  }

  if (listaJogadores[2]) {
    document.getElementById("nome3").innerText = listaJogadores[2].nome;
    document.getElementById("pts3").innerText = listaJogadores[2].pontos + " pts";
    document.getElementById("img3").src = listaJogadores[2].foto;
  }

  tocarSomVitoria();
}

function tocarSomVitoria() {
  var som = new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3");
  som.play();
}
