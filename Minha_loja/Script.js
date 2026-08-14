const Produtos = [
    {
        Nome: "Smartphone",
        Preco: 1500,
        Categoria: "Eletrônicos",
        Imagem: "./img/Celular.png"
    },
    {
        Nome: "TV",
        Preco: 1500,
        Categoria: "Eletrônicos",
        Imagem: "./img/Celular.png"
    }
]

const container= document.getElementById("Products");

Produtos.forEach(
    Produto => {
        const card = document.createElement("article")
        card.classList.add("Product-Card");

        card.innerHTML = `
        <img class:Product-Image src="${Produto.Imagem}" alt="" width="400" height="300"></img>
        <h2>${Produto.Nome}</h2>
        <h2 class="preço-de-produto">R$${Produto.Preco}</h2>
        <h2>Categoria:${Produto.Categoria}</h2>`
        
        container.appendChild(card);
    }
)