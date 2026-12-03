class Atleta {

    constructor(dorsal, nombre, apellidos, categoria, especialidad, edad, mejor_marca) {
        this.dorsal = dorsal;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.categoria = categoria;
        this.especialidad = especialidad;
        this.edad = edad;
        this.mejor_marca = mejor_marca;
    }

    toString() {
        return `Dorsal: ${this.dorsal}, Nombre: ${this.nombre}, Apellidos: ${this.apellidos}, Categoría: ${this.categoria}, Especialidad: ${this.especialidad}, Edad: ${this.edad}, Mejor Marca: ${this.mejor_marca}`;
    }
}