let valorTotal = parseFloat(prompt("Digite o valor total"));
let numPessoas = parseInt(prompt("Digite o número de pessoas"));
let garcomGorjeta = prompt("Você aceita paga a taxa do garçom");

if (garcomGorjeta === 'sim') {
    let valorcomgorjeta = valorTotal * 0.10
    let dividir = valorcomgorjeta / numPessoas
    let resultado = (valorTotal / numPessoas) + dividir
    console.log(`Cada pessoa tera que pagar R$ ${resultado}`)
} else {
    resultado = valorTotal / numPessoas
    console.log(`sem taxa do garçom cada um tera que pagar R$ ${resultado}`)
}