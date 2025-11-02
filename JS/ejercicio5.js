const Persona = {
    nombre: "Juan",
    edad: 25,
    ciudad: "Lima",
    trabajo: "Ingeniero industrial",
}
function recorrerObjeto(Persona) {
    let npropiedades = 0;
    for (let propiedad in Persona) {
        console.log(`${propiedad}: ${Persona[propiedad]}`);
        npropiedades++;
    }
    return npropiedades;
}
let total = recorrerObjeto(Persona);
console.log("Número total de propiedades:" + total);