function repetidos(numero, arreglo) {
    let conteo = new Map();
    for (let elemento of arreglo) {
        elemento = parseInt(elemento);
        if (conteo.has(elemento)) {
            conteo.set(elemento, conteo.get(elemento) + 1);
        } else {
            conteo.set(elemento, 1);
        }
    }
    return conteo.get(numero) || 0;
}
let numero = parseInt(prompt("Ingrese un número a buscar:"));
let arreglo = [];
let n = parseInt(prompt("¿Cuántos elementos desea ingresar en el arreglo?"));
for (let i = 0; i < n; i++) {
    let elemento = prompt(`Ingrese el elemento ${i + 1}:`);
    arreglo.push(elemento);
}
let cantidad = repetidos(numero, arreglo);
console.log(`El número ${numero} se repite ${cantidad} veces en el arreglo.`);
