document.getElementById("botaoLogin").addEventListener("click", function () {
    const username = document.getElementById("username");
    const senha = document.getElementById("senha");

    if (username.value.trim() === "" || senha.value.trim() === "") {
        alert("Preencha usuário e senha!"); // Depois pode trocar pelo jAlertWifi
        return;
    }

    const dadosSalvos = localStorage.getItem("users");

    if (dadosSalvos === null) {
        alert("Usuário inexistente.");
        return;
    }

    const users = JSON.parse(dadosSalvos);
    let usuarioEncontrado = false;

    for (let i = 0; i < users.usuarios.length; i++) {
        if (users.usuarios[i].usuario === username.value && users.usuarios[i].senha === senha.value) {
            usuarioEncontrado = true;
            break;
        }
    }

    if (usuarioEncontrado) {
        localStorage.setItem("usuarioLogado", username.value);
        window.location.href = "jogo.html";
    } else {
        alert("Usuário inexistente ou senha incorreta.");
        username.value = "";
        senha.value = "";
    }
});