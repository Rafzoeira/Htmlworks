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
        card.classList.add("product-Card");

        card.innerHTML = `
        <h2>${Produto.Imagem}</h2>
        <h2>${Produto.Nome}</h2>
        <h2 class="preço-de-produto">R$${Produto.Preco}</h2>
        <h2>Categoria:${Produto.Categoria}</h2>`
        
        container.appendChild(card);
    }
)