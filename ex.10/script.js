let contaDeLuz = parseFloat(prompt("Digite o valor da conta de luz"))
let moradores = parseInt(prompt("Digite o número de moradores"))
let arCondicionado = prompt("algum morador usou ar-condicionadok o mês todo Digite sim ou não")

if (arCondicionado === 'sim') {
    let morador_ar = contaDeLuz * 0.4
    let valorNormal = contaDeLuz - morador_ar
    let divisao = valorNormal / (moradores - 1)
    console.log(`O total da conta de luz é de R$ ${contaDeLuz} o morador que utilizou o ar-condicionado paga 40% da conta que é R$ ${morador_ar.toFixed(2)} e os outros moradores pagam os outros 60% que é R$ ${valorNormal.toFixed(2)} divindo esse valor cada morador pagará R$ ${divisao.toFixed(2)}`)

} else {
    let total = contaDeLuz / moradores
    console.log(`O total da conta de luz é de R$ ${contaDeLuz} esse mês nenhum morador usou o ar-condicionado ninguem pagará a mais cada morador terá que pagar R$ ${total}`)
}