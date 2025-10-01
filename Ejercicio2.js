// Por Jaime Merino
// Crea un array de números desordenados. Usa sort() con una función de comparación para ordenarlos de menor a mayor.

const numeros = [42, 7, 19, 3, 88, 15];

numeros.sort((a, b) => a - b);

console.log(numeros);