let page = 0;
let limit = 20;

async function loadPokemon() {
    let offset = page * limit;
    let url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
    let res = await fetch(url);
    let data = await res.json();
    showList(data.results);
    document.getElementById("pageNum").innerText = "Page " + (page + 1);
}

function showList(list) {
    let container = document.getElementById("pokemonList");
    container.innerHTML = "";
    list.forEach(p => {
        let div = document.createElement("div");
        div.className = "pokemon";
        div.innerHTML = `
            <span>${p.name}</span>
            <button onclick="showDetails('${p.name}')">View Details</button>
        `;
        container.appendChild(div);
    });
}

async function showDetails(name) {
    let res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    let data = await res.json();

    let box = document.getElementById("details");
    box.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p>ID: ${data.id}</p>
        <p>Weight: ${data.weight}</p>
    `;

    document.getElementById("popup").style.display = "flex";
}

document.getElementById("closeBtn").addEventListener("click", function() {
    document.getElementById("popup").style.display = "none";
});

document.getElementById("prevBtn").addEventListener("click", function() {
    if (page > 0) {
        page--;
        loadPokemon();
    }
});

document.getElementById("nextBtn").addEventListener("click", function() {
    page++;
    loadPokemon();
});

window.onclick = function(e) {
    let popup = document.getElementById("popup");
    if (e.target == popup) {
        popup.style.display = "none";
    }
}

loadPokemon();
