// let ingressos = parseInt(prompt("Quantos ingressos são"));
// let meiaEntrada = parseInt(prompt("Quantos ingressos são de meia-entrada (estudante)"));
// let ingresosInteiro = ingressos - meiaEntrada;
// let inteira = 30 ;
// let meia = 15;
// let totalInteira = inteira * ingresosInteiro;
// let totalMeia = meia * meiaEntrada;
// let valorTotal = totalInteira + totalMeia;

// if(valorTotal > 100){
//     let desconto = valorTotal * 0.05;
//     let  totalComDesconto = valorTotal - desconto;
//     console.log(` Valor a pagar com desconto de 5% R$ ${totalComDesconto} reais.`)

// }else{
//     console.log(`Valor total R$ ${valorTotal} reais.`)
// }




// Versão 2
let ingressos = parseInt(prompt("Quantos ingressos são"));
let meiaEntrada = parseInt(prompt("Quantos ingressos são de meia-entrada (estudante)"));
let ingresosInteiro = ingressos - meiaEntrada;
let inteira = 30;
let meia = 15;
let total = (inteira * ingresosInteiro) + (meia * meiaEntrada)

if (total > 100) {
    let desconto = total * 0.05;
    let totalComDesconto = total - desconto;
    console.log(` Valor a pagar com desconto de 5% R$ ${totalComDesconto} reais.`)

} else {
    console.log(`Valor total R$ ${total} reais.`)
}