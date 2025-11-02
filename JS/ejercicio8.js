class Persona {
    constructor(nombre, edad, ciudad) {
        this.nombre = nombre;
        this.edad = edad;
        this.ciudad = ciudad;
    }
    toString() {
        return `Nombre: ${this.nombre}, Edad: ${this.edad}, Ciudad: ${this.ciudad}`;
    }
}
class Estudiante extends Persona {
    constructor(nombre, edad, ciudad, carrera, promedio) {
        super(nombre, edad, ciudad);
        this.carrera = carrera;
        this.promedio = promedio;
    }
    estudiar() {
        console.log(`${this.nombre} está estudiando la carrera de ${this.carrera}.`);
    }
    mostrarPromedio() {
        console.log(`${this.nombre} tiene un promedio de ${this.promedio}.`);
    }
    toString() {
        return `${super.toString()}, Carrera: ${this.carrera}, Promedio: ${this.promedio}`;
    }
}
class Profesor extends Persona {
    constructor(nombre, edad, ciudad, materia, añosExperiencia) {
        super(nombre, edad, ciudad);
        this.materia = materia;
        this.añosExperiencia = añosExperiencia;
    }
    enseñar() {
        console.log(`${this.nombre} está enseñando ${this.materia}.`);
    }
    mostrarExperiencia() {
        console.log(`${this.nombre} tiene ${this.añosExperiencia} años de experiencia.`);
    }
    toString() {
        return `${super.toString()}, Materia: ${this.materia}, Años de experiencia: ${this.añosExperiencia}`;
    }
}
let persona1 = new Persona("Juan", 45, "Arequipa");
let estudiante1 = new Estudiante("Ana", 20, "Cusco", "Ingeniería", 17);
let profesor1 = new Profesor("Luis", 45, "Arequipa", "Matemáticas", 15);
estudiante1.estudiar();
estudiante1.mostrarPromedio();
profesor1.enseñar();
profesor1.mostrarExperiencia();
let personas = [persona1, estudiante1, profesor1];
function mostrarPersonas(arr) {
    for (let p of arr) {
        console.log(p.toString());
    }
}
mostrarPersonas(personas);
