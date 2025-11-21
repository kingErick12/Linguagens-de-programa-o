const cardContainer = document.querySelector(".card-container");
const searchInput = document.querySelector("header input");
let dados = [];

async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        // renderizarCards(dados); // Não exibe mais os cards inicialmente
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function iniciarBusca() {
    const termoBusca = searchInput.value.toLowerCase();

    if (termoBusca.trim() === "") {
        cardContainer.innerHTML = ""; // Se a busca estiver vazia, limpa a tela
        return;
    }

    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) || // Busca no nome
        (dado.descriçao || dado.descricao || "").toLowerCase().includes(termoBusca) // Busca na descrição (com ou sem cedilha)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (const dado of dados) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
                <h2>${dado.nome}</h2> 
                <p><strong>Ano:</strong> ${dado.ano || dado.data_criacao}</p>
                <p>${dado.descriçao || dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados assim que o script é executado
carregarDados();

// Adiciona o evento de "Enter" no campo de busca
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        iniciarBusca();
    }
});
