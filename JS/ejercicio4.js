const persona = {
    nombre: "Juan",
    edad: 25,
    ciudadResidencia: "Lima",
}
function cambiarResidencia(persona, nuevaCiudad) {
    persona.ciudadResidencia = nuevaCiudad;
}
let nuevaCiudad = prompt("Ingrese la nueva ciudad de residencia:");
cambiarResidencia(persona, nuevaCiudad);
console.log(`La nueva ciudad de residencia de ${persona.nombre} es ${persona.ciudadResidencia}.`);