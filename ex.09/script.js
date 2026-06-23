let horas = parseFloat(prompt("Quanta horas você trabalhou de segunda a sexta"))
let media = horas / 5

if (horas >= 30) {
    console.log(`você trabalhou ${media} horas por dia o total de segunda a sexta é ter trabalhado ${horas} horas meta batida`)
} else if (horas >= 25) {
    console.log(`você trabalhou ${media} horas por dia o total de segunda a sexta é ter trabalhado ${horas} horas quase lá na meta`)

} else {
    console.log(`você trabalhou ${media} horas por dia o total de segunda a sexta é ter trabalhado ${horas} horas abaixo da média`)

}