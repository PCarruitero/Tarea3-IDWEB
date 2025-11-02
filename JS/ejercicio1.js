function crearMapEnArreglos(claves, valores) {
    let mapa = new Map();
    for(let i = 0; i < claves.length; i++) {
        mapa.set(claves[i], valores[i]);
    }
    return mapa;
}
let claves = prompt("Ingrese las claves separadas por comas:").split(",");
let valores = prompt("Ingrese los valores separadas por comas:").split(",");
let mapaResultado = crearMapEnArreglos(claves, valores);
console.log(mapaResultado);