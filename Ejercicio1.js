// Por Jaime Merino
// Crear una función que reciba un array de objetos y devuelva solo los nombres.

function obtenerNombres(arrayObjetos) {
  return arrayObjetos.map(objeto => objeto.nombre);
}

const personas = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 30 },
  { nombre: "María", edad: 22 }
];

console.log(obtenerNombres(personas));