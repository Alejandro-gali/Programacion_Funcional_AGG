/*
A. Inicializar página: Al abrir la página web, el programa deberá inicializar
automáticamente un array con, al menos, 10 atletas de ejemplo y mostrar todos
sus datos en la tabla.
*/
function inicializar_pagina() {
    atletas = [
        new Atleta(1, "Pedro", "Jiménez Vega", "Sub-20", "400 metros", 19, 50.94),
        new Atleta(1, "Pedro", "Jiménez Vega", "Sub-20", "400 metros", 19, 50.94),
        new Atleta(2, "Hugo", "Galán Ramírez", "Sub-18", "100 metros", 17, 11.54),
        new Atleta(3, "Pablo", "Elena Ruíz", "Senior", "Maratón", 31, 7200.98),
        new Atleta(4, "Mario", "Palacios Mendoza", "Senior", "Salto de longitud", 25, 12.61),
        new Atleta(5, "Alberto", "Heredia Blanco", "Máster", "1.500 metros", 42, 213.55)
    ];
}

function imprimir_tabla(atletas) {
    const cuerpo = document.getElementById("cuerpo-tabla-atletas");

    vaciar_tabla();

    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo.appendChild(tr);

        Object.values(atleta).forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
    });

    contar_inscritos(atletas);
}

function vaciar_tabla() {
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}

/*
B. Buscar atletas por categoría: Al pulsar el botón correspondiente, se solicitará
mediante prompt() una categoría y se mostrarán únicamente los atletas que
pertenezcan a ella.
*/
function filtrar_atletas(atletas) {
    const categoria = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(categoria.toUpperCase()));

    imprimir_tabla(filtro);
    if (filtro.length == 0) {
        const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo_tabla.appendChild(span);
    }
}

/*
C. Mostrar todos los atletas: Se incorporará un botón que permita recuperar el
listado completo de atletas, independientemente de los filtros aplicados
anteriormente.
*/
function mostrar_atletas(atletas) { // Mostrar Atletas es mi limpiar filtros
    imprimir_tabla(atletas);
    let inputBusqueda = document.getElementById("input-busqueda");
    inputBusqueda.value = "";
    let msgEstadisticas = document.getElementById("msg-estadisticas");
    msgEstadisticas.textContent = "";
    let msgTotalAtletas = document.getElementById("msg-total-atletas");
    msgTotalAtletas.textContent = "";
}

/*
D. Calcular estadísticas del club: Se deberán mostrar los siguientes datos
estadísticos: La edad media de todos los atletas. El atleta con mayor edad. El
atleta con menor edad.
*/
function mostrar_stats(atletas) {
    let edadMedia = atletas.map(atleta => atleta.edad).reduce((edad, acum) => acum + edad);
    let mayorEdad = [];
    mayorEdad = atletas.slice().sort((a1, a2) => a1.edad - a2.edad)[0].toString();
    let menorEdad = [];
    menorEdad = atletas.slice().sort((a1, a2) => a2.edad - a1.edad)[0].toString();

    const cuerpoSpan = document.getElementById("msg-estadisticas");

    const pEdadMedia = document.createElement("p");
    pEdadMedia.textContent = `La edad media de los atletas es: ${Math.round(edadMedia / atletas.length)}`;

    const pMayorEdad = document.createElement("p");
    pMayorEdad.textContent = `El atleta con mayor edad es: ${mayorEdad}`;

    const pMenorEdad = document.createElement("p");
    pMenorEdad.textContent = `El atleta con menor edad es: ${menorEdad}`;

    cuerpoSpan.appendChild(pEdadMedia);
    cuerpoSpan.appendChild(pMayorEdad);
    cuerpoSpan.appendChild(pMenorEdad);
}

/*
E. Incorporar un nuevo atleta: Mediante un botón, se solicitarán todos los datos
necesarios para registrar un nuevo atleta. Una vez introducidos, se añadirá al
array y se actualizará automáticamente la tabla. Se deberá comprobar que el
dorsal no esté ya asignado a otro atleta.
*/
function inscribir_atleta(atletas) {
    let dorsal = parseInt(window.prompt("Introduce el dorsal: "));
    let nombre = window.prompt("Introduce el nombre: ");
    let apellidos = window.prompt("Introduce los apellidos: ");
    let categoria = window.prompt("Introduce su categoría: ");
    let especialidad = window.prompt("Introduce su especialidad: ");
    let edad = parseInt(window.prompt("Introduce la edad: "));
    let mejor_marca = parseFloat(window.prompt("Introduce la mejor_marca"));

    let dorsalYa = atletas.map(atleta => atleta.dorsal);
    if (dorsalYa.includes(dorsal)) {
        window.alert(`Ya existe un atleta con el dorsal ${dorsal} en el club.`);
        return;
    }

    let atletaNuevo = new Atleta(dorsal, nombre, apellidos, categoria, especialidad, edad, mejor_marca);
    atletas.push(atletaNuevo);
    imprimir_tabla(atletas);
}

/*
F. Dar de baja a un atleta: Se solicitará mediante prompt() el dorsal del atleta que
se desea eliminar. Si existe, se eliminará del array y se actualizará la tabla. Si no
existe, se mostrará un mensaje informativo.
*/
function dar_de_baja(atletas) {
    let dorsal = parseInt(window.prompt("Introduce el dorsal: "));

    let dorsales = atletas.map(atleta => atleta.dorsal);
    if (!dorsales.includes(dorsal)) {
        window.alert(`No hay ningún atleta con el dorsal ${dorsal} en el club.`);
        return;
    }

    let posEliminar = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(posEliminar, 1);
    imprimir_tabla(atletas);
}

/*
G. Ordenar los atletas: La tabla permitirá ordenar los registros haciendo clic sobre el
encabezado de la columna nombre. El orden será exclusivamente ascendente y
dicho orden desaparecerá al pulsar “Mostrar todos los datos”.
*/
function ordenar_nombre(atletas) {
    let atletasOrdenado = atletas.slice().sort((a1, a2) => a1.nombre.localeCompare(a2.nombre));
    imprimir_tabla(atletasOrdenado);
}

/*
H. Mostrar información del listado: Debajo de la tabla aparecerá un contador con
el siguiente formato: "Se muestran n de x atletas registrados". El primer valor
indicará el número de atletas visibles en ese momento y el segundo el número
total de atletas registrados.
*/
function contar_inscritos(atletas) {
    const cuerpoSpan = document.getElementById("msg-total-atletas");
    const mensaje = document.createElement("P");

    // Conseguir el número de atletas actuales
    

    mensaje.textContent = `Se muestran n de ${atletas.length} atletas registrados`;
    cuerpoSpan.appendChild(mensaje);
}

/*
I. Mejorar las marcas personales: Se añadirá un botón que permita mejorar las
marcas personales de los atletas. Al pulsarlo, se solicitará mediante prompt() un
porcentaje de mejora que se aplicará a todas las marcas numéricas del listado. Se
tendrá en cuenta que, en las pruebas de atletismo medidas en tiempo, una mejora
implica reducir el tiempo registrado.
*/
function mejor_marca(atletas) {
    const ptgMejora = parseFloat(window.prompt("Introduzca el porcentaje de mejora para el tiempo de las marcas."));

    if (ptgMejora > 100 || ptgMejora <= 0) {
        window.alert("El porcentaje de mejora no puede ser mayor a 100 o menor o igual a 0");
        return;
    }

    atletas.forEach(atleta => {
        atleta.mejor_marca = (atleta.mejor_marca * ((100 - ptgMejora) / 100)).toFixed(2);
    });

    imprimir_tabla(atletas);
}

/*
J. Detectar atletas duplicados: Se incorporará un botón que permita detectar y
eliminar posibles registros duplicados. Se considerará que dos atletas están
duplicados cuando tengan el mismo dorsal. En caso de encontrar duplicados, se
conservará únicamente uno de los registros.
*/
function eliminar_duplicados(atletas) {
    let conjunto_atletas = new Set();
    atletas.forEach(atleta => conjunto_atletas.add(atleta));
    atletas = [...conjunto_atletas];

    imprimir_tabla(atletas);
}

/*
K. Vaciar el registro de atletas: Se añadirá un botón que permita eliminar todos los
atletas del array y dejar la tabla completamente vacía. Antes de realizar esta
operación, se solicitará confirmación al usuario.
*/
function eliminar_tabla(atletas) {
    const confirmacion = window.prompt("¿Está seguro de eliminar todos los registros?").toUpperCase();

    if (confirmacion == "SI") {
        atletas.splice(0, atletas.length);
    }

    imprimir_tabla(atletas);
}