document.querySelector("form").addEventListener("submit", function (evento) {
    evento.preventDefault();
    fazerLogin();
});

function fazerLogin() {
    const usuario = document.getElementById("usuario");
    const senha = document.getElementById("senha");

    if (usuario.value.trim() === "" || senha.value.trim() === "") {
        alert("Preencha usuário e senha!");
        return;
    }

    const dadosSalvos = localStorage.getItem("users");

    if (dadosSalvos === null) {
        alert("Usuário inexistente.");
        return;
    }

    let users;

    try {
        users = JSON.parse(dadosSalvos);
    } catch (erro) {
        localStorage.removeItem("users");
        alert("Usuário inexistente.");
        return;
    }

    if (!users || !Array.isArray(users.usuarios)) {
        localStorage.removeItem("users");
        alert("Usuário inexistente.");
        return;
    }

    let usuarioEncontrado = false;

    for (let i = 0; i < users.usuarios.length; i++) {
        if (users.usuarios[i].usuario === usuario.value && users.usuarios[i].senha === senha.value) {
            usuarioEncontrado = true;
            break;
        }
    }

    if (usuarioEncontrado) {
        localStorage.setItem("usuarioLogado", usuario.value);
        window.location.href = "jogo.html";
    } else {
        alert("Usuário inexistente ou senha incorreta.");
        usuario.value = "";
        senha.value = "";
    }
}