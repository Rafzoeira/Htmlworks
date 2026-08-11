const Produtos = [
{
    id: 1,
    nome: "Carrinho de controle remoto.",
    preco: 50.00,
    categoria: "Brinquedo"

},
{
    id: 2,
    nome: "BrilhaVidro.",
    preco: 10.00,
    categoria: "Limpeza"
},
{   id: 3,
    nome: "Amassador.",
    preco: 8.00,
    categoria: "Cozinha"
},
{   id: 4,
    nome: "Moedor de Carne.",
    preco: 22.00,
    categoria: "Cozinha"
},
{   id: 5,
    nome: "Esponja",
    preco: 5,
    categoria: "Limpeza"
}
]

function ListarProdutos (lista) {
   lista.forEach(produto => {
    const {id,nome,preco,categoria} = produto;
    console.log(`id:${id} Nome:${nome} Preço:${preco} Categoria: ${categoria}`)
}); 
}

console.log("Produtos:")

ListarProdutos(Produtos)


function ListarProdutosEspecificos (categoria) {
    return Produtos.filter(
        Produto =>Produto.categoria === categoria
    );
}

function ListarProdutosEspecificos2 (lista,categoria) {
    return lista.filter(
        Produto =>Produto.categoria === categoria
    );
}

console.log("")

const produtoslimpeza=ListarProdutosEspecificos ("Limpeza")

ListarProdutos(produtoslimpeza)

const produtosbaratos= ListarProdutosBaratos(20)

function ListarProdutosBaratos(preco) {return Produtos.filter(
        Produto => Produto.preco <= preco)}

function ListarProdutosBaratos2(lista,preco) {return lista.filter(
        Produto => Produto.preco <= preco)}

console.log("Produtos mais baratos que vinte:")
ListarProdutos(produtosbaratos)

const produtosnovos= [
    ...Produtos,
{
    id: 7,
    nome: "Boneca",
    preco: 15.00,
    categoria: "Brinquedo"
}
]
console.log("Produtos novos:")
const brinquedos=ListarProdutosEspecificos2(produtosnovos,"Brinquedo")

ListarProdutos(brinquedos)

const JSONbrinquedos = JSON.stringify(brinquedos)
console.log(JSONbrinquedos)

const container = document.getElementsById("Product-List")

Produtos.forEach(
    Produto => {
        const card = document.createElement("article");
        card.classList.add("Product-Card");
        card.innerHTML = `
        <h3>${Produto.nome}</h3>
        <p>${Produto.preco}</p>
        <p>${Produto.categoria}</p>
        `
        container.appendChild(card);
    }
)