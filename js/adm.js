/* =========================================
   Conecta Procópio - Área administrativa (Projeto 2)
   Cadastro de usuários com DOM + Web Storage (Local Storage)
   ========================================= */

// Todos os usuários ficam em UMA única chave do Local Storage,
// guardados como um vetor de objetos JSON:
// [{ "id": 1732712345678, "data": "27/11/2026 18:30:15", "nome": "Maria", "email": "maria@email.com" }]
const CHAVE_STORAGE = "conectaProcopio.usuarios";

// ---------- Elementos da página (API DOM) ----------
const formulario = document.getElementById("form-usuario");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const mensagem = document.getElementById("mensagem");
const botaoLimpar = document.getElementById("botao-limpar");
const botaoExcluirTodos = document.getElementById("botao-excluir-todos");
const campoPesquisa = document.getElementById("campo-pesquisa");
const textoPesquisa = document.getElementById("texto-pesquisa");
const lista = document.getElementById("lista-usuarios");
const listaVazia = document.getElementById("lista-vazia");
const contador = document.getElementById("contador");

// ---------- Funções de acesso ao Local Storage (API Web Storage) ----------

// Lê a chave e converte o texto JSON de volta para um vetor de objetos.
function lerUsuarios() {
  const dados = localStorage.getItem(CHAVE_STORAGE);
  if (dados === null) {
    return [];
  }
  try {
    const usuarios = JSON.parse(dados);
    return Array.isArray(usuarios) ? usuarios : [];
  } catch (erro) {
    return [];
  }
}

// Converte o vetor de objetos para texto JSON e grava na chave.
function salvarUsuarios(usuarios) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(usuarios));
}

// ---------- 1. Incluir dados do formulário na lista e no Local Storage ----------

function cadastrarUsuario(evento) {
  evento.preventDefault(); // impede o recarregamento da página

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim().toLowerCase();

  // Validação dos campos
  if (nome === "" || email === "") {
    mostrarMensagem("Preencha o nome e o e-mail.", "erro");
    (nome === "" ? campoNome : campoEmail).focus();
    return;
  }
  if (!campoEmail.checkValidity()) {
    mostrarMensagem("Digite um e-mail válido. Ex.: maria@email.com", "erro");
    campoEmail.focus();
    return;
  }

  const usuarios = lerUsuarios();

  const emailRepetido = usuarios.some(function (usuario) {
    return usuario.email === email;
  });
  if (emailRepetido) {
    mostrarMensagem("Este e-mail já está cadastrado.", "erro");
    campoEmail.focus();
    return;
  }

  // Objeto com a data de envio e os 2 campos do formulário
  // O id identifica cada item na hora de excluir (nunca se repete)
  const ultimoId = usuarios.length > 0 ? usuarios[usuarios.length - 1].id : 0;
  const novoUsuario = {
    id: Math.max(Date.now(), ultimoId + 1),
    data: new Date().toLocaleString("pt-BR"),
    nome: nome,
    email: email
  };

  usuarios.push(novoUsuario);
  salvarUsuarios(usuarios);

  limparCampos();
  textoPesquisa.value = ""; // mostra a lista completa com o novo usuário
  exibirUsuarios();
  mostrarMensagem("Usuário " + nome + " cadastrado com sucesso!", "sucesso");
}

// ---------- 2. Excluir um item da lista e do Local Storage ----------

function excluirUsuario(id) {
  const usuarios = lerUsuarios();
  const usuario = usuarios.find(function (item) {
    return item.id === id;
  });
  if (!usuario) {
    return;
  }

  const confirmou = confirm("Deseja realmente excluir o usuário \"" + usuario.nome + "\"?");
  if (!confirmou) {
    return;
  }

  const restantes = usuarios.filter(function (item) {
    return item.id !== id;
  });
  salvarUsuarios(restantes);
  exibirUsuarios();
  mostrarMensagem("Usuário " + usuario.nome + " excluído.", "sucesso");
}

// ---------- 3. Excluir todos os itens da lista e do Local Storage ----------

function excluirTodos() {
  const usuarios = lerUsuarios();
  if (usuarios.length === 0) {
    mostrarMensagem("A lista já está vazia.", "erro");
    return;
  }

  const confirmou = confirm("Deseja realmente excluir TODOS os " + usuarios.length + " usuários cadastrados?");
  if (!confirmou) {
    return;
  }

  localStorage.removeItem(CHAVE_STORAGE);
  textoPesquisa.value = "";
  exibirUsuarios();
  mostrarMensagem("Todos os usuários foram excluídos.", "sucesso");
}

// ---------- 4. Pesquisar um campo do formulário ----------

// Devolve só os usuários cujo campo escolhido (nome ou e-mail)
// contém o texto digitado, sem diferenciar maiúsculas, minúsculas e acentos.
function pesquisarUsuarios(usuarios) {
  const campo = campoPesquisa.value; // "nome" ou "email"
  const termo = normalizar(textoPesquisa.value.trim());

  if (termo === "") {
    return usuarios;
  }

  return usuarios.filter(function (usuario) {
    return normalizar(usuario[campo]).includes(termo);
  });
}

function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// ---------- 5. Limpar os campos do formulário ----------

function limparCampos() {
  formulario.reset();
  mostrarMensagem("", "");
  campoNome.focus();
}

// ---------- Exibição da lista não ordenada (API DOM) ----------

function exibirUsuarios() {
  const todos = lerUsuarios();
  const filtrados = pesquisarUsuarios(todos);

  lista.innerHTML = ""; // remove os itens antigos antes de redesenhar

  filtrados.forEach(function (usuario) {
    lista.appendChild(criarItem(usuario));
  });

  // Contador e mensagens de lista vazia / pesquisa sem resultado
  contador.textContent = todos.length + (todos.length === 1 ? " usuário" : " usuários");

  if (todos.length === 0) {
    listaVazia.textContent = "Nenhum usuário cadastrado ainda.";
    listaVazia.hidden = false;
  } else if (filtrados.length === 0) {
    listaVazia.textContent = "Nenhum usuário encontrado para \"" + textoPesquisa.value.trim() + "\".";
    listaVazia.hidden = false;
  } else {
    listaVazia.hidden = true;
  }

  botaoExcluirTodos.disabled = todos.length === 0;
}

// Cria um <li> com: data de envio, nome, e-mail e o botão de excluir.
// Usa textContent (e não innerHTML) para que o texto digitado
// pelo usuário nunca seja interpretado como HTML.
function criarItem(usuario) {
  const item = document.createElement("li");
  item.className = "usuario";

  const dados = document.createElement("div");
  dados.className = "usuario-dados";

  const data = document.createElement("span");
  data.className = "usuario-data";
  data.textContent = usuario.data;

  const nome = document.createElement("strong");
  nome.className = "usuario-nome";
  nome.textContent = usuario.nome;

  const email = document.createElement("span");
  email.className = "usuario-email";
  email.textContent = usuario.email;

  dados.append(data, nome, email);

  const botaoExcluir = document.createElement("button");
  botaoExcluir.type = "button";
  botaoExcluir.className = "botao-excluir";
  botaoExcluir.title = "Excluir " + usuario.nome;
  botaoExcluir.setAttribute("aria-label", "Excluir " + usuario.nome);
  botaoExcluir.innerHTML = '<i class="material-icons">delete</i>';
  botaoExcluir.addEventListener("click", function () {
    excluirUsuario(usuario.id);
  });

  item.append(dados, botaoExcluir);
  return item;
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}

// ---------- Eventos ----------

formulario.addEventListener("submit", cadastrarUsuario);
botaoLimpar.addEventListener("click", limparCampos);
botaoExcluirTodos.addEventListener("click", excluirTodos);
textoPesquisa.addEventListener("input", exibirUsuarios);
campoPesquisa.addEventListener("change", exibirUsuarios);

// Ao abrir a página, mostra o que já estava salvo no Local Storage
exibirUsuarios();
