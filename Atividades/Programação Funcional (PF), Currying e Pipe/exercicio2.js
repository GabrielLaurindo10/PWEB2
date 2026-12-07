// Tarefa 2.1: Implementação da Função pipe
const pipe = (...fns) => (x) => {
    return fns.reduce((valorAtual, funcao) => funcao(valorAtual), x);
};

// Funções auxiliares (puras)
const toUpperCase = (str) => str.toUpperCase();
const removeSpaces = (str) => str.replace(/\s/g, '');
const addExclamation = (str) => `${str}!`;

// Pipeline:
const processaString = pipe(
    toUpperCase,
    removeSpaces,
    addExclamation
);
console.log(processaString("programacao funcional")); // Esperado: "PROGRAMACAOFUNCIONAL!"
