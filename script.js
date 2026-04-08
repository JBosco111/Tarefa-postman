const API = "https://crudcrud.com/api/d94349a05a514f3ea934a36d52f0af8f/clientes";
const lista = document.getElementById("listaClientes");

//  LISTAR CLIENTES
function listarClientes() {
    lista.innerHTML = "";

    fetch(API)
        .then(res => res.json())
        .then(clientes => {
            clientes.forEach(cliente => {
                const li = document.createElement("li");

                li.innerHTML = `
                    ${cliente.nome} - ${cliente.email}
                    <button class="delete" onclick="deletarCliente('${cliente._id}')">X</button>
                `;

                lista.appendChild(li);
            });
        });
}

//  ADICIONAR CLIENTE
document.getElementById("add").addEventListener("click", () => {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    if (!nome || !email) {
        alert("Preencha todos os campos!");
        return;
    }

    fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, email })
    })
    .then(() => {
        document.getElementById("nome").value = "";
        document.getElementById("email").value = "";
        listarClientes();
    });
});

//  DELETAR CLIENTE
function deletarCliente(id) {
    fetch(`${API}/${id}`, {
        method: "DELETE"
    })
    .then(() => listarClientes());
}

// CARREGAR AUTOMATICAMENTE
listarClientes();