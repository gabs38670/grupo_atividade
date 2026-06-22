let conducoes = parseInt(prompt("Quantas conduções você pega no dia"));
let tarifa = parseFloat(prompt("Informe o valor da tarifa cheia"));

if( conducoes > 1){
        let tarifaCheia = tarifa * conducoes
        let valorUnitario = tarifaCheia / conducoes; 
        let metade = valorUnitario /2 
        let segundaTarifa = valorUnitario +  (metade * conducoes)
        let total = segundaTarifa - metade
        alert(`${conducoes} condução no dia Gastou R$ ${total.toFixed(2)} de passagem `)
}else{
    console.log(`${conducoes} condução no dia gastou R$ ${tarifa.toFixed(2)}`)
}
