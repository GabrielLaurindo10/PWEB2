// Tarefa 1.1: Implementação da Função Curried
const calculaImposto = (taxa) => {
    return (valor) => {
        return valor * (1 + taxa);
    };
};

// Teste:
const impostoICMS = calculaImposto(0.18); 
const impostoIPI = calculaImposto(0.05);  

console.log(`Valor com ICMS: ${impostoICMS(100)}`); 
console.log(`Valor com IPI: ${impostoIPI(100)}`);   

//Tarefa 1.2: Vantagem do Currying
// A principal vantagem é a reutilização de código e a especialização de funções. Em uma aplicação real, como um sistema de vendas, não precisamos ficar passando a taxa do imposto toda vez que formos calcular o preço de um produto. Com o currying, criamos funções específicas (como impostoICMS) que já guardam o valor da taxa na memória, deixando o código mais limpo, legível e evitando a repetição desnecessária de parâmetros.
