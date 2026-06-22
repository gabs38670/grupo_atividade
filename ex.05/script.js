let idade = parseInt(prompt("Digite sua idade"));
 
if(idade < 18){
    alert(`${idade} anos não entra`)
}else if (idade === 18 || idade === 19){
    alert(`${idade} anos entra, mas paga ingresso cheio (R$ 40)`)
}else(
    alert(`${idade} anos entra com desconto de estudante (R$ 25)`)
)