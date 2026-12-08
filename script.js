const btnpesquisarPokemon = document.getElementById("btnPesquisar");
const btnlimparPokemon = document.getElementById("btnLimpar");
const resultadoPokemon = document.getElementById("resultado")

btnpesquisarPokemon.addEventListener("click", event => {
    event.preventDefault();
    const inputPokemon = document.getElementById("pokemoninput")
    const valorPokemon = inputPokemon.value.trim().toLowerCase(); // a API exige minúsculas
    if (valorPokemon === "") {
        alert("por favor, insira o nome ou número de um pokemon");
        return;
    }
    const url = `https://pokeapi.co/api/v2/pokemon/${valorPokemon}`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                console.error("Pokemon nao encontrado");
            }
            return response.json();
        })
        .then(data => {
            atribuirCampos(data)
        })
        .catch(erro => {
            console.error("Erro ao buscar o Pokemon", erro);
            alert("Pokemon nao encontrado");
        })
});

function atribuirCampos(data) {
    document.getElementById('imagem').src = data.sprites.other["official-artwork"].front_default;
    document.querySelector('#nome').value = data.name;
    document.querySelector('#numero').value = data.id;
    document.querySelector('#tipo').value = data.types.map(t => t.type.name).join(", ");
  
}

btnlimparPokemon.addEventListener('click', (event) => {
    event.preventDefault()
    document.getElementById('pokemoninput').value = "";
    document.getElementById('imagem').src = "";
    document.querySelector('#nome').value = "";
    document.querySelector('#numero').value = "";
    document.querySelector('#tipo').value = "";
    
})