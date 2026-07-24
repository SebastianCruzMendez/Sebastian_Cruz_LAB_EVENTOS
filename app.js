const visorNumero = document.getElementById("visornumero");
const visorModulo = document.getElementById("visorModulo");
const btnLlamar = document.getElementById("btnLlamar");
const buscador = document.getElementById("buscador");
const contadorFila = document.getElementById("contadorFila");
const listaEspera = document.getElementById("listaEspera");
const mensajeVacio = document.getElementById("mensajeVacio");

let turnos = [
    {
        codigo: "A-01",
        nombre: "Vanessa Matallana",
        tramite: "Medicina general",
        modulo: 1,
        atendido: false
    },
    {
        codigo: "A-02",
        nombre: "Santiago Cruz",
        tramite: "Información",
        modulo: 2,
        atendido: false
    },
    {
        codigo: "A-03",
        nombre: "Antony Cruz",
        tramite: "Odontologia",
        modulo: 3,
        atendido: false
    },
    {
        codigo: "A-04",
        nombre: "Yenny Cruz",
        tramite: "Información",
        modulo: 2,
        atendido: false
    },
    {
        codigo: "A-05",
        nombre: "Monica Cruz",
        tramite: "Psicologia",
        modulo: 4,
        atendido: false
    },
    {
        codigo: "A-06",
        nombre: "Esteban Cruz",
        tramite: "Medicina general",
        modulo: 1,
        atendido: false
    }
];

function actualizarContador() {
    const turnosEnEspera = document.querySelectorAll(".turno:not(.turno--atendido)");
    contadorFila.textContent = turnosEnEspera.length;

    if (mensajeVacio) {
        if (turnosEnEspera.length === 0) {
            mensajeVacio.style.display = "block";
        } else {
            mensajeVacio.style.display = "none";
        }
    }
}
function pintarFila() {
    listaEspera.innerHTML = "";

    for (let i = 0; i < turnos.length; i++) {
        const turnoActual = turnos[i];

        const li = document.createElement("li");
        li.className = "turno";
        li.dataset.codigo = turnoActual.codigo;
        li.dataset.modulo = turnoActual.modulo;

        const spanCodigo = document.createElement("span");
        spanCodigo.className = "turno__codigo";
        spanCodigo.textContent = turnoActual.codigo;

        const divDatos = document.createElement("div");
        divDatos.className = "turno__datos";

        const pNombre = document.createElement("p");
        pNombre.className = "turno__nombre";
        pNombre.textContent = turnoActual.nombre;

        const pTramite = document.createElement("p");
        pTramite.className = "turno__tramite";
        pTramite.textContent = `${turnoActual.tramite} · Módulo ${turnoActual.modulo}`;

        const spanEstado = document.createElement("span");
        spanEstado.className = "turno__estado";

        if (turnoActual.atendido) {
            li.classList.add("turno--atendido");
            spanEstado.textContent = "Atendido";
        } else {
            spanEstado.textContent = "En espera";
        }

        divDatos.appendChild(pNombre);
        divDatos.appendChild(pTramite);
        divDatos.appendChild(spanEstado);

        li.appendChild(spanCodigo);
        li.appendChild(divDatos);

        const btnCancelar = document.createElement("button");
        btnCancelar.className = "turno__cancelar";
        btnCancelar.textContent = "Cancelar";
        btnCancelar.dataset.codigo = turnoActual.codigo;

        li.appendChild(btnCancelar);
        listaEspera.appendChild(li);
    }

    actualizarContador();
}

function llamarSiguiente() {
    let turnoEncontrado = false;

    for (let i = 0; i < turnos.length; i++) {
        if (!turnos[i].atendido) {
            turnos[i].atendido = true;

            visorNumero.textContent = turnos[i].codigo;
            visorModulo.textContent = `Módulo ${turnos[i].modulo}`;

            turnoEncontrado = true;
            pintarFila();
            break;
        }
    }

    if (!turnoEncontrado) {
        visorNumero.textContent = "---";
        visorModulo.textContent = "Sin turnos en espera";
    }
}

function aplicarBusqueda() {
    const textoBusqueda = buscador.value.toLowerCase();
    const listaTurnos = document.querySelectorAll(".turno");

    for (let i = 0; i < listaTurnos.length; i++) {
        const turnoItem = listaTurnos[i];
        const contenidoTurno = turnoItem.textContent.toLowerCase();

        if (contenidoTurno.includes(textoBusqueda)) {
            turnoItem.classList.remove("turno--oculto");
        } else {
            turnoItem.classList.add("turno--oculto");
        }
    }
}

btnLlamar.addEventListener("click", llamarSiguiente);

listaEspera.addEventListener("click", function (evento) {
    if (evento.target.classList.contains("turno__cancelar")) {
        const codigoTurno = evento.target.dataset.codigo;

        for (let i = 0; i < turnos.length; i++) {
            if (turnos[i].codigo === codigoTurno) {
                turnos[i].atendido = true;
                break;
            }
        }

        pintarFila();
    }
});

buscador.addEventListener("input", aplicarBusqueda);

pintarFila();
