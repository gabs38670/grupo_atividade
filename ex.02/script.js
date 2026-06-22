let alcool = parseFloat(prompt("Digite o preço litro do álcool"));
let gasolina = parseFloat(prompt("Digite o preço litro do gasolina"));
let resultado = alcool/gasolina;
console.log(resultado);

if (resultado <= 0.70) {
    alert("compensa colocar alcool")
} else {
    alert("compensa colocar gasolina")
}