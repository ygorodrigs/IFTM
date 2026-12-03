document.querySelector("form").addEventListener("submit", function (evento) {
    evento.preventDefault();
    cadastrarUsuario();
});

function cadastrarUsuario() {
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    // 1. Validação de campos vazios e confirmação de senha
    if (usuario === "" || senha === "" || confirmarSenha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (senha !== confirmarSenha) {
        alert("As senhas não conferem!");
        return;
    }

    // 2. Recupera a lista atual ou cria a estrutura inicial
    const dadosSalvos = localStorage.getItem("users");
    let users = { usuarios: [] };

    if (dadosSalvos) {
        try {
            const dados = JSON.parse(dadosSalvos);
            if (dados && Array.isArray(dados.usuarios)) {
                users = dados;
            }
        } catch (erro) {
            users = { usuarios: [] };
        }
    }

    // 3. Impede cadastro duplicado
    for (let i = 0; i < users.usuarios.length; i++) {
        if (users.usuarios[i].usuario === usuario) {
            alert("Usuário já cadastrado!");
            return;
        }
    }

    // 4. Adiciona o novo objeto no array e salva de volta como texto JSON
    users.usuarios.push({ usuario: usuario, senha: senha });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Cadastro realizado com sucesso!");
    window.location.href = "index.html";
}