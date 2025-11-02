class EquipoFutbol {
    nombre = "";
    ciudad = "";
    constructor(nombre, ciudad) {
        this.nombre = nombre;
        this.ciudad = ciudad;
    }
    saludar(nombre, ciudad) {
        console.log(`Bienvenidos al equipo de ${this.nombre} de la ciudad de ${this.ciudad}`);
    }
}
let equipo1 = new EquipoFutbol("Melgar", "Arequipa");
equipo1.saludar(equipo1.nombre, equipo1.ciudad);
