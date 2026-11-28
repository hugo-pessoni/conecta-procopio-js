# 💻 Conecta Procópio

> Tecnologia ao alcance de todos.

Website de uma ONG fictícia de **inclusão digital** em Cornélio Procópio – PR, desenvolvido para os **Projetos Práticos 1 (HTML e CSS) e 2 (JavaScript)** da disciplina **EC47C – Programação Web Front-End (2026/02)**, ministrada pela professora Rosangela de Fátima Pereira Marquesone, na Universidade Tecnológica Federal do Paraná (UTFPR).

| | |
|---|---|
| 🌐 **Site publicado (Projeto 2)** | https://hugo-pessoni.github.io/conecta-procopio-js/ |
| ⚙️ **Página Adm (Projeto 2)** | https://hugo-pessoni.github.io/conecta-procopio-js/adm.html |
| 🎬 **Vídeo de apresentação (Projeto 2)** | https://youtu.be/dsYCwFZkcy4 |
| 🗃️ **Projeto 1 (HTML e CSS)** | [repositório](https://github.com/hugo-pessoni/conecta-procopio) · [site](https://hugo-pessoni.github.io/conecta-procopio/) · [vídeo](https://youtu.be/QDiKWu-luj4) |
| 👤 **Integrante** | Hugo Rafael Pessoni Batista ([currículo](https://hugo-pessoni.github.io/cv-css-hugo/)) |

---

## ⚙️ Projeto 2: área administrativa em JavaScript

O menu de todas as páginas ganhou o item **Adm** (ícone + texto). Ele abre a página `adm.html`, que segue o mesmo padrão visual do Projeto 1 (fontes, cores, cabeçalho e rodapé) e permite cadastrar os usuários da aplicação.

### Funcionalidades

| Funcionalidade | Como funciona | Função em `js/adm.js` |
|---|---|---|
| **Cadastrar** | O botão "Cadastrar" valida nome e e-mail, cria um objeto com a **data de envio**, o **nome** e o **e-mail**, mostra o item na lista não ordenada logo abaixo do formulário e grava no Local Storage | `cadastrarUsuario()` |
| **Excluir um item** | Cada item tem uma lixeira. Pergunta ao usuário (`confirm`) e remove o item da lista e do Local Storage | `excluirUsuario(id)` |
| **Excluir todos** | Pergunta ao usuário (`confirm`) e remove todos os itens da lista e a chave do Local Storage | `excluirTodos()` |
| **Pesquisar** | O usuário escolhe o campo (**nome** ou **e-mail**) e digita o texto. A lista mostra só os itens que atendem ao critério, sem diferenciar maiúsculas, minúsculas e acentos | `pesquisarUsuarios()` |
| **Limpar campos** | O botão "Limpar campos" esvazia o formulário | `limparCampos()` |

Detalhes extras:

- Os dados continuam na lista mesmo depois de recarregar ou fechar a página, porque ela é montada a partir do Local Storage ao abrir.
- Mensagens de retorno para sucesso e erro (campos vazios, e-mail inválido e e-mail já cadastrado).
- Contador de usuários e aviso quando a lista está vazia ou a pesquisa não encontra nada.
- O texto digitado é inserido com `textContent` (e não `innerHTML`), para que nunca seja interpretado como HTML.

### Armazenamento no Local Storage

Todos os usuários ficam em **uma única chave**, `conectaProcopio.usuarios`, com os valores em **JSON** (um vetor de objetos):

```json
[
  {
    "id": 1795815012588,
    "data": "27/11/2026, 18:30:12",
    "nome": "Maria da Silva",
    "email": "maria@email.com"
  }
]
```

- `JSON.stringify()` converte o vetor em texto antes do `localStorage.setItem()`;
- `JSON.parse()` converte o texto de volta em vetor depois do `localStorage.getItem()`;
- o `id` identifica cada item na hora de excluir.

### APIs utilizadas

Somente JavaScript puro, sem frameworks nem bibliotecas:

- **API DOM**: `getElementById`, `createElement`, `append`/`appendChild`, `textContent`, `addEventListener` (`submit`, `click`, `input`, `change`) e `reset()` do formulário;
- **API Web Storage**: `localStorage.getItem`, `setItem` e `removeItem`.

---

## 📌 Sobre o projeto

Muitas famílias e escolas da região ainda não têm computador em casa ou não sabem usar a tecnologia no dia a dia. Ao mesmo tempo, empresas e pessoas descartam equipamentos que ainda funcionam. A **Conecta Procópio** une as duas pontas:

1. **Doação**: recebe computadores e peças que não são mais usados;
2. **Recondicionamento**: voluntários consertam, atualizam e testam cada equipamento;
3. **Entrega**: os computadores vão para famílias e escolas cadastradas;
4. **Capacitação**: quem recebe pode fazer cursos gratuitos de informática.

### 🎯 Público-alvo

Famílias de baixa renda, estudantes e escolas públicas de Cornélio Procópio e região, além de doadores e voluntários.

### 🌍 ODS atendido

**ODS 9 – Indústria, Inovação e Infraestrutura**, em especial a meta **9.c**: *aumentar significativamente o acesso às tecnologias de informação e comunicação*.

---

## 🖥️ Páginas

| Página | Arquivo | Conteúdo |
|---|---|---|
| **Principal** | `index.html` | Cabeçalho com menu (incluindo **Adm**), apresentação da ONG, "Como funciona", cursos gratuitos, ODS 9, números e rodapé |
| **Cadastro** | `cadastro.html` | Formulário com 7 campos. O botão de envio leva ao login |
| **Login** | `login.html` | Formulário com e-mail e senha. O botão de envio leva à página principal |
| **Adm** *(Projeto 2)* | `adm.html` | Cadastro de usuários (nome e e-mail), lista, pesquisa e exclusão, com Local Storage |

---

## 🗂️ Estrutura do projeto

```
conecta-procopio-js/
├── index.html          → página principal
├── cadastro.html       → página de cadastro
├── login.html          → página de login
├── adm.html            → área administrativa (Projeto 2)
├── css/
│   └── style.css       → folha de estilo externa, usada por todas as páginas
├── js/
│   └── adm.js          → JavaScript da área administrativa (Projeto 2)
├── figs/               → imagens do site (ilustrações em SVG)
├── prints/             → prints da validação no W3C (Projeto 1)
└── README.md
```

---

## ✅ Critérios do Projeto 2

| Critério | Situação |
|---|---|
| Item "Adm" no menu da página principal, abrindo `adm.html` no mesmo padrão de estilo | ✅ |
| Formulário com nome do usuário e e-mail e botão "Cadastrar" | ✅ |
| Lista não ordenada (`ul`) abaixo do formulário, com data de envio, nome e e-mail | ✅ |
| Dados em uma única chave do Local Storage, com valores em JSON | ✅ |
| Excluir um item (lista + Local Storage), com confirmação | ✅ |
| Excluir todos os itens (lista + Local Storage), com confirmação | ✅ |
| Pesquisar por um dos campos do formulário | ✅ nome ou e-mail |
| Limpar os campos do formulário | ✅ |
| Somente APIs DOM e Web Storage, sem frameworks ou bibliotecas | ✅ |
| Publicação no GitHub Pages | ✅ |

---

## ▶️ Como executar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/hugo-pessoni/conecta-procopio-js.git
   ```
2. Abra o arquivo `index.html` no navegador, ou use a extensão **Live Server** do VS Code.
3. Clique em **Adm** no menu.

---

## 👤 Integrante

**Hugo Rafael Pessoni Batista**: [currículo](https://hugo-pessoni.github.io/cv-css-hugo/) · [GitHub](https://github.com/hugo-pessoni)

---

<sub>Projeto acadêmico. A Conecta Procópio é uma ONG fictícia, e os números exibidos no site são ilustrativos.</sub>
