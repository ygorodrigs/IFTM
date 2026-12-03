const usuarioLogado = localStorage.getItem("usuarioLogado");
if (!usuarioLogado) {
    window.location.href = "index.html";
} else {
    document.getElementById("nomeUsuario").textContent = usuarioLogado;
}

let intervaloNumeros;
let intervaloTempo;
let estadoJogo = "parado";
let numeroAtual = null;
let numeroRespondido = true;
let tempoRestante = 0;
let intervaloJogo = 0;
let acertos = 0;
let erros = 0;
let total = 0;

const numero = document.getElementById("numAleatorio");
const nivelDificuldade = document.getElementById("nivelDificuldade");
const tempo = document.getElementById("tempo");
const configuracoes = {
    2000: { duracao: 60 },
    1000: { duracao: 45 },
    500: { duracao: 30 }
};

document.getElementById("botaoIniciar").addEventListener("click", function () {
    if (estadoJogo === "pausado") {
        iniciarIntervalos();
        return;
    }

    limparIntervalos();
    acertos = 0;
    erros = 0;
    total = 0;

    intervaloJogo = Number(nivelDificuldade.value);
    tempoRestante = configuracoes[intervaloJogo].duracao;
    atualizarTempo();
    atualizarEstatisticas();
    gerarNumero();
    iniciarIntervalos();
});

document.getElementById("botaoPausar").addEventListener("click", function () {
    if (estadoJogo !== "ativo") {
        return;
    }

    limparIntervalos();
    estadoJogo = "pausado";
});

document.getElementById("botaoParar").addEventListener("click", function () {
    limparIntervalos();
    estadoJogo = "parado";
    numeroAtual = null;
    numeroRespondido = true;
    numero.textContent = "—";
    acertos = 0;
    erros = 0;
    total = 0;
    tempoRestante = 0;
    atualizarTempo();
    atualizarEstatisticas();
});

document.getElementById("botaoSair").addEventListener("click", function () {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
});

nivelDificuldade.addEventListener("change", function () {
    if (estadoJogo !== "ativo") {
        return;
    }

    intervaloJogo = Number(nivelDificuldade.value);
    limparIntervalos();
    iniciarIntervalos();
});

numero.addEventListener("click", function () {
    if (estadoJogo !== "ativo" || numeroAtual === null || numeroRespondido) {
        return;
    }

    if (numeroAtual % 2 === 0) {
        acertos++;
    } else {
        erros++;
    }

    numeroRespondido = true;
    atualizarEstatisticas();
});

function iniciarIntervalos() {
    estadoJogo = "ativo";
    intervaloNumeros = setInterval(gerarNumero, intervaloJogo);
    intervaloTempo = setInterval(function () {
        tempoRestante--;
        atualizarTempo();

        if (tempoRestante <= 0) {
            limparIntervalos();
            estadoJogo = "finalizado";
            if (numeroAtual !== null && !numeroRespondido && numeroAtual % 2 === 0) {
                erros++;
                numeroRespondido = true;
                atualizarEstatisticas();
            }
        }
    }, 1000);
}

function limparIntervalos() {
    clearInterval(intervaloNumeros);
    clearInterval(intervaloTempo);
}

function gerarNumero() {
    if (numeroAtual !== null && !numeroRespondido && numeroAtual % 2 === 0) {
        erros++;
    }

    numeroAtual = Math.floor(Math.random() * 100) + 1;
    numero.textContent = numeroAtual;
    numeroRespondido = false;

    if (numeroAtual % 2 === 0) {
        total++;
    }

    atualizarEstatisticas();
}

function atualizarEstatisticas() {
    document.getElementById("acertos").textContent = acertos;
    document.getElementById("erros").textContent = erros;
    document.getElementById("total").textContent = total;
    const porcentagem = total === 0 ? 0 : Math.round((acertos / total) * 100);
    document.getElementById("porcentagemAcertos").textContent = porcentagem + "%";
}

function atualizarTempo() {
    tempo.textContent = String(tempoRestante).padStart(2, "0");
}
