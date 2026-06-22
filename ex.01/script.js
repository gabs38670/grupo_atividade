let num = parseInt(prompt("digite o ultimo numero da sua placa"));
let semana = (prompt("digite o dia da semana"));


if (num > 0 && semana === "segunda") {
    console.log("hoje o número da sua placa não podera rodar");
} else if (num > 2 && semana === "terça") {
    console.log("hoje o número da sua placa não podera rodar");
} else if (num > 4 && semana === "quarta") {
    console.log("hoje o número da sua placa não podera rodar");
} else if (num > 6 && semana === "quinta") {
    console.log("hoje o número da sua placa não podera rodar");
} else if (num > 8 || num === 0 && semana === "sexta") {
    console.log("hoje o número da sua placa não podera rodar");
} else {
    console.log("hoje seu carro pode rodar");
}
