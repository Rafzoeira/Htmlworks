//variaveis//

const nomeLoja = "Minha Loja Online."

let produto = "Smartphone";
let preco = 1500;
let emPromocao = true

function Calculardesconto (preco,desconto) {
 preco - (preco * desconto)
}

let precofinal = Calculardesconto(10,0.5)
console.log(`${precofinal}`)

