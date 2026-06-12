const curiosidades = [

    "Akira utilizou mais de 160 mil desenhos individuais.",

    "50 cores foram criadas exclusivamente para o filme.",

    "As vozes dos personagens foram gravadas antes da animação.",

    "Akira ajudou a popularizar os animes no Ocidente.",

    "O filme foi lançado em 1988.",

    "Katsuhiro Otomo escreveu e desenhou todo o mangá.",

    "Neo-Tóquio foi inspirada na reconstrução de Tóquio após a guerra."

];

const btnCuriosidade =
document.getElementById("btnCuriosidade");

const textoCuriosidade =
document.getElementById("textoCuriosidade");

btnCuriosidade.addEventListener("click", () => {

    const indice =
    Math.floor(Math.random() * curiosidades.length);

    textoCuriosidade.textContent =
    curiosidades[indice];

});

const imagens = [

    "cenario1.jpg",
    "cenario2.jpg",
    "cenario3.jpg",
    "cenario4.jpg"

];

let indiceAtual = 0;

const imagem =
document.getElementById("imagemDinamica");

const btnImagem =
document.getElementById("btnImagem");

btnImagem.addEventListener("click", () => {

    indiceAtual++;

    if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }

    imagem.src = imagens[indiceAtual];

});

const estrelas =
document.querySelectorAll(".estrela");

const mensagem =
document.getElementById("mensagemAvaliacao");

estrelas.forEach((estrela) => {

    estrela.addEventListener("click", () => {

        const valor =
        estrela.getAttribute("data-valor");

        estrelas.forEach((e) => {
            e.classList.remove("ativa");
        });

        for (let i = 0; i < valor; i++) {
            estrelas[i].classList.add("ativa");
        }

        mensagem.textContent =
        `Você avaliou o site com ${valor} estrela(s). Obrigada pelo feedback!`;

    });

});