const carros = ["Touro", "HB20", "Corolla", "Mercedes Benz"];

let removido = carros.pop();
console.table(carros);

carros.push("Cadilac");
console.table(carros);

// Meétodo slice(start, end)
console.log(carros.slice(1, 3));

// Método splice(indice, qtd_remover, elementos_inserir,)
carros.splice(2, 0, "Creta"); // adiciona "Creta" no indice 2
console.table(carros);

carros.splice(1, 1, "Hillux"); // removendo "HB20" (indice 1)e inserindo "Hillux"neste indice

carros.splice(3, 1); // remove o elemento do indice 3
console.table(carros);

