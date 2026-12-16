// nome da gaveta onde os dados ficam salvos
var NOME_BANCO = "jogadores_projeto";

// salva a lista de jogadores no navegador
function salvarNoBanco(lista) {
  var texto = JSON.stringify(lista);
  localStorage.setItem(NOME_BANCO, texto);
}

// busca os jogadores salvos no navegador
function buscarDoBanco() {
  var salvo = localStorage.getItem(NOME_BANCO);

  if (salvo != null) {
    return JSON.parse(salvo);
  } else {
    var exemplo = [
      { nome: "Miles", foto: avatares[1].foto, fase: 5, pontos: 300 },
      { nome: "Eleven", foto: avatares[22].foto, fase: 3, pontos: 200 },
      { nome: "Elsa", foto: avatares[12].foto, fase: 2, pontos: 100 }
    ];
    return exemplo;
  }
}

// apaga os dados quando o professor zera o jogo
function limparBanco() {
  localStorage.removeItem(NOME_BANCO);
}
