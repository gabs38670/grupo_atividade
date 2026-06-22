let num1 = parseFloat(prompt("Digite a primeira nota"));
let num2 = parseFloat(prompt("Digite a segunda nota"));
let num3 = parseFloat(prompt("Digite a terceira tnota"));
let media = (num1 + num2 + num3) /3;
 
if(media >= 7){
    console.log(`nota ${media.toFixed(2)} aprovado`)
}else if(media > 5 && media< 7){
    console.log(`nota ${media.toFixed(2)} recuperação`)
}else {
    console.log(`nota ${media.toFixed(2)} reprovado`)
}
 