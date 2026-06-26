const URL_VIACEP = "https://viacep.com.br/ws/";


const inputCep       = document.getElementById("inputCep");
const btnBuscar      = document.getElementById("btnBuscar");
const mensagemErro   = document.getElementById("mensagemErro");
const divResultado   = document.getElementById("resultado");


const resCep         = document.getElementById("resCep");
const resLogradouro  = document.getElementById("resLogradouro");
const resComplemento = document.getElementById("resComplemento");
const resBairro      = document.getElementById("resBairro");
const resLocalidade  = document.getElementById("resLocalidade");
const resUf          = document.getElementById("resUf");
const resDdd         = document.getElementById("resDdd");


inputCep.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    buscarCep();
  }
});


async function buscarCep() {
  
  const cep = inputCep.value.replace(/\D/g, "");


  ocultarResultado();
  ocultarErro();

  if (cep.length !== 8) {
    exibirErro("CEP inválido. Digite 8 números.");
    return;
  }


  btnBuscar.disabled = true;
  btnBuscar.textContent = "Buscando...";

  try {

    const resposta = await fetch(`${URL_VIACEP}${cep}/json/`);

 
    if (!resposta.ok) {
      throw new Error("Erro ao conectar com a API.");
    }

    const dados = await resposta.json();


    if (dados.erro) {
      exibirErro("CEP não encontrado. Verifique e tente novamente.");
      return;
    }

    preencherResultado(dados);

  } catch (erro) {

    exibirErro("Não foi possível realizar a consulta. Verifique sua conexão.");
    console.error("Erro na requisição:", erro);

  } finally {

    btnBuscar.disabled = false;
    btnBuscar.textContent = "Buscar";
  }
}


function preencherResultado(dados) {
  resCep.textContent         = dados.cep         || "—";
  resLogradouro.textContent  = dados.logradouro  || "—";
  resComplemento.textContent = dados.complemento || "—";
  resBairro.textContent      = dados.bairro      || "—";
  resLocalidade.textContent  = dados.localidade  || "—";
  resUf.textContent          = dados.uf          || "—";
  resDdd.textContent         = dados.ddd         || "—";

  divResultado.classList.remove("oculto");
}


function exibirErro(mensagem) {
  mensagemErro.textContent = mensagem;
  mensagemErro.classList.remove("oculto");
}


function ocultarErro() {
  mensagemErro.textContent = "";
  mensagemErro.classList.add("oculto");
}


function ocultarResultado() {
  divResultado.classList.add("oculto");
}