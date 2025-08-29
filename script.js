// URL base da API
const API_URL = "http://localhost:8080/usuarios";

// ------------------- ADICIONAR USUÁRIO (POST) -------------------
async function adicionarUsuario() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const usuario = {nome, email, senha };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    });

    if (response.ok) {
        alert("Usuário adicionado com sucesso!");
        limparTela();
        listarUsuarios();
    } else {
        alert("Erro ao adicionar usuário");
    }
}

// ------------------- LISTAR USUÁRIOS (GET) -------------------
async function listarUsuarios() {
    const response = await fetch(API_URL);
    const usuarios = await response.json();

    const lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";

    usuarios.forEach(u => {
        lista.innerHTML += `<li>ID: ${u.id} - ${u.nome} [${u.email}]</li>`;
    });
}

// ------------------- ATUALIZAR USUÁRIO (PUT) -------------------
async function atualizarUsuario() {
    let id = document.getElementById("idAtualizar").value;
    let nome = document.getElementById("nomeAtualizar").value;
    let email = document.getElementById("emailAtualizar").value;
    let senha = document.getElementById("senhaAtualizar").value;

    const usuario = { nome, email, senha };

    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    });

    if (response.ok) {
        alert("Usuário atualizado com sucesso!");
        limparTela();
        listarUsuarios();
    } else {
        alert("Erro ao atualizar usuário");
    }
}

// ------------------- DELETAR USUÁRIO (DELETE) -------------------
async function deletarUsuario() {
    const id = document.getElementById("deleteId").value;

    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (response.ok) {
        alert("Usuário deletado com sucesso!");
        limparTela();
        listarUsuarios();
    } else {
        alert("Erro ao deletar usuário");
    }
}

// ------------------- LIMPAR TELA -------------------
function limparTela() {
    document.querySelectorAll("input").forEach(input => input.value = "");
    document.getElementById("listaUsuarios").innerHTML = "";
}
