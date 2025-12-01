let dados = [];
const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("#busca");

// Carrega os dados do JSON assim que a página é carregada
window.addEventListener('DOMContentLoaded', async () => {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
});

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();

    if (termoBusca.trim() === "") {
        renderizarCards(dados); // Se a busca estiver vazia, mostra todos os cards
        return;
    }

    const dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) ||
               dado.descricao.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
} 

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos

    for (let dado of dados) {
        let article = document.createElement("article");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao}</p>
        <img src="${dado.imagem}" alt="Ilustração sobre ${dado.nome}">
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        <a href="${dado.arquivo}" target="_blank">Exercícios</a>
        `
        cardContainer.appendChild(article);
     }
}