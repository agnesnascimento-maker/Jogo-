// ==========================================
// BANCO DE DADOS DO JOGO (BACKEND.JS)
// ==========================================

// Nome da "gaveta" onde os dados ficam salvos no navegador
var NOME_BANCO = "jogadores_projeto";

// 1. Função para SALVAR a lista de jogadores no banco
function salvarNoBanco(lista) {
  // Transforma a lista em texto e guarda no navegador
  var texto = JSON.stringify(lista);
  localStorage.setItem(NOME_BANCO, texto);
}

// 2. Função para BUSCAR os jogadores salvos no banco
function buscarDoBanco() {
  var salvo = localStorage.getItem(NOME_BANCO);

  // Se já tiver jogadores salvos, devolve a lista
  if (salvo != null) {
    return JSON.parse(salvo);
  } else {
    // Se estiver vazio, cria 3 jogadores de exemplo para testar o ranking
    var exemplo = [
      { nome: "Miles", foto: avatares[1].foto, fase: 5, pontos: 300 },
      { nome: "Eleven", foto: avatares[22].foto, fase: 3, pontos: 200 },
      { nome: "Elsa", foto: avatares[12].foto, fase: 2, pontos: 100 }
    ];
    return exemplo;
  }
}

// 3. Função para APAGAR tudo do banco (quando o professor clica em Zerar)
function limparBanco() {
  localStorage.removeItem(NOME_BANCO);
}
