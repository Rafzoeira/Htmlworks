const produtos = [
{
nome:"Caneta",
Price: 10
}
,{
    nome:"Caneca",
    Price: 30
}
,{
    nome: "Kit Clip",
    Price: 10
}
]

console.log(produtos[0].nome)
console.log(produtos[0].Price)

const produtoJson = JSON.stringify(produtos[1]);
console.log(produtoJson)

const produtoObjeto = JSON.parse(produtoJson);
console.log(produtoObjeto)

const produtosBaratos = produtos.filter(
    produto => produto.preco<20
)

for(let i=0;i<produtosBaratos.length;i++){
    console.log(`Nome: ${produtosBaratos[i].nome} - Preço: ${produtosBaratos[i].Price}`)
}

