function revertirMapa(mapa) {
    let mapaRevertido = new Map();
    for (let [clave, valor] of mapa) {
        mapaRevertido.set(valor, clave);
    }
    return mapaRevertido;
}
let mapa = new Map();
let n = parseInt(prompt("¿Cuántos pares clave-valor desea ingresar en el mapa?"));
for (let i = 0; i < n; i++) {
    let clave = prompt(`Ingrese la clave ${i + 1}:`);
    let valor = prompt(`Ingrese el valor ${i + 1}:`);
    mapa.set(clave, valor);
}
console.log("Mapa revertido:", revertirMapa(mapa));