function range(start, end, step = 1) {
    if (end === undefined) {
        end = start;
        start = 1;
    }
    let numeros = [];
    if (start < end || start == end) {
        for (let i = start; i <= end; i += step) {
            numeros.push(i);
        }
    } else {
        for (let i = start; i >= end; i -= step) {
            numeros.push(i);
        }
    }
    return numeros;
}
console.log(range(4));
console.log(range(3, 7));
console.log(range(2, 10, 2));
console.log(range(10, 5));
console.log(range(12, -3, 3));