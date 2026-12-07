// Trazendo o pipe do exercício anterior para este arquivo funcionar sozinho
const pipe = (...fns) => (x) => {
    return fns.reduce((valorAtual, funcao) => funcao(valorAtual), x);
};

// Tarefa 3.1: Funções Curried (Implemente aqui)
const multiplicaPor = (fator) => {
    return (numero) => {
        return numero * fator;
    };
};

const somaCom = (valor) => {
    return (numero) => {
        return numero + valor;
    };
};

// Tarefa 3.2: Pipeline
const calcular = pipe(
    multiplicaPor(2),
    somaCom(5),
    multiplicaPor(3)
);

// Teste:
console.log(calcular(10)); // Esperado: (10 * 2 + 5) * 3 = 75
