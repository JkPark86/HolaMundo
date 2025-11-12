let alumnos = [
    "BONILLA GUTIERREZ DAVID ALEJANDRO",
    "CERVANTES GUERRERO VANESSA",
    "CORTES MARTINEZ RICARDO",
    "DIAZ HERNANDEZ PEDRO ALEJANDRO",
    "FLORES NAVARRETE DANNA PAOLA",
    "FUENTES MARTINEZ IVAN DARIO",
    "GARCIA SANCHEZ OMAR ALEJANDRO",
    "HERNANDEZ HERNANDEZ CRISTIAN HERNAN",
    "HERNANDEZ PEÑALOZA JOSE JESUS",
    "HUERTA MACIAS LUIS ISRAEL",
    "JUAREZ FIGUEROA JOAN JAVIER",
    "LEMUS HUERTA GUADALUPE",
    "LOPEZ PARRA ANGEL GABRIEL",
    "MATAMOROS TAPIA PAOLA ESTEFANY",
    "MOLINA DE LA CRUZ AARON",
    "MONJARAZ CRUZ LESLY GUADALUPE",
    "MORALES RIVERA AXEL",
    "RIOS PEREZ ANDRES EDUARDO",
    "SALAZAR AMBROSIO MARISOL"
];

const resultadoDiv = document.getElementById('resultado');
const contadorP = document.getElementById('contador-alumnos');
const btnAlumnos = document.getElementById('btnAlumnos');
const listaRestanteDiv = document.getElementById('lista-restante'); 

function renderizarLista() {
    if (alumnos.length === 0) {
        listaRestanteDiv.innerHTML = '<p class="text-center text-muted">No quedan alumnos en la lista.</p>';
        return;
    }

    let listaHTML = '<ul class="list-group">';

    alumnos.forEach(alumno => {
        listaHTML += `<li class="list-group-item">${alumno}</li>`;
    });

    listaHTML += '</ul>';
    
    listaRestanteDiv.innerHTML = listaHTML;
}

function actualizarContador() {
    contadorP.textContent = `Alumnos restantes: ${alumnos.length}`;
}

function mostrarYEliminarAlumno() {
    if (alumnos.length > 0) {
       
        const indiceAleatorio = Math.floor(Math.random() * alumnos.length);
        

        const nombreAlumno = alumnos[indiceAleatorio];
        
    
        resultadoDiv.innerHTML = `<h4 class="text-success">${nombreAlumno}</h4>`;
        
        alumnos.splice(indiceAleatorio, 1);
     
        actualizarContador();
        renderizarLista(); 
        

    } else {
        resultadoDiv.innerHTML = '<h4 class="text-danger">¡Lista de alumnos vacía!</h4>';
        btnAlumnos.disabled = true; 
        btnAlumnos.textContent = 'Lista Terminada';
        contadorP.textContent = 'Alumnos restantes: 0';
        resultadoDiv.classList.remove('alert-primary');
        resultadoDiv.classList.add('alert-warning');
        renderizarLista();
    }
}


btnAlumnos.addEventListener('click', mostrarYEliminarAlumno);


document.addEventListener('DOMContentLoaded', () => {
    actualizarContador();
    renderizarLista(); 
});