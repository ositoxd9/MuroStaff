var listaUsuarios = [];
var sesion = null;
var modoOscuroActivo = false;
var letraGrandeActiva = false;
var altoContrasteActivo = false;
var espaciadoTextoActivo = false;

window.onload = function () {
    cargarPreferenciasUX();
    var datosSesion = localStorage.getItem("sesionUsuario");
    if (!datosSesion) {
        window.location.href = "index.html";
        return;
    }
    sesion = JSON.parse(datosSesion);
    document.getElementById("bienvenidaUsuario").innerText = "Sesión activa: " + sesion.email;
    obtenerUsuarios();
};

function cargarPreferenciasUX() {
    if (localStorage.getItem("modoOscuro") === "true") {
        modoOscuroActivo = true;
    }
    if (localStorage.getItem("letraGrande") === "true") {
        letraGrandeActiva = true;
    }
    if (localStorage.getItem("altoContraste") === "true") {
        altoContrasteActivo = true;
    }
    if (localStorage.getItem("espaciadoTexto") === "true") {
        espaciadoTextoActivo = true;
    }
    aplicarEstilosUX();
}

function cambiarModoOscuro() {
    modoOscuroActivo = !modoOscuroActivo;
    localStorage.setItem("modoOscuro", modoOscuroActivo);
    aplicarEstilosUX();
}

function cambiarTamanoLetra() {
    letraGrandeActiva = !letraGrandeActiva;
    localStorage.setItem("letraGrande", letraGrandeActiva);
    aplicarEstilosUX();
}

function cambiarAltoContraste() {
    altoContrasteActivo = !altoContrasteActivo;
    localStorage.setItem("altoContraste", altoContrasteActivo);
    aplicarEstilosUX();
}

function cambiarEspaciadoTexto() {
    espaciadoTextoActivo = !espaciadoTextoActivo;
    localStorage.setItem("espaciadoTexto", espaciadoTextoActivo);
    aplicarEstilosUX();
}

function aplicarEstilosUX() {
    var cuerpo = document.body;
    var panelForm = document.getElementById("panelFormulario");
    var btnOscuro = document.getElementById("btnModoOscuro");
    var btnLetra = document.getElementById("btnTamanoLetra");
    var btnContraste = document.getElementById("btnAltoContraste");
    var btnEspaciado = document.getElementById("btnEspaciado");
    var btnLimpiar = document.getElementById("btnLimpiar");

    if (modoOscuroActivo) {
        cuerpo.classList.remove("bg-light", "text-dark");
        cuerpo.classList.add("bg-dark", "text-light");
        if (panelForm) {
            panelForm.classList.remove("bg-white", "text-dark");
            panelForm.classList.add("bg-secondary", "text-white");
        }
        if (btnOscuro) {
            btnOscuro.innerText = "Modo claro";
        }
        if (btnLimpiar) {
            btnLimpiar.classList.remove("btn-outline-secondary");
            btnLimpiar.classList.add("btn-light");
        }
    } else {
        cuerpo.classList.remove("bg-dark", "text-light");
        cuerpo.classList.add("bg-light", "text-dark");
        if (panelForm) {
            panelForm.classList.remove("bg-secondary", "text-white");
            panelForm.classList.add("bg-white", "text-dark");
        }
        if (btnOscuro) {
            btnOscuro.innerText = "Modo oscuro";
        }
        if (btnLimpiar) {
            btnLimpiar.classList.remove("btn-light");
            btnLimpiar.classList.add("btn-outline-secondary");
        }
    }

    if (letraGrandeActiva) {
        cuerpo.style.fontSize = "1.2rem";
        if (btnLetra) {
            btnLetra.innerText = "Letra normal";
        }
    } else {
        cuerpo.style.fontSize = "1rem";
        if (btnLetra) {
            btnLetra.innerText = "Letra grande";
        }
    }

    if (panelForm) {
        if (altoContrasteActivo) {
            panelForm.classList.remove("border-0");
            panelForm.classList.add("border", "border-3", "border-warning");
            if (btnContraste) {
                btnContraste.innerText = "Contraste normal";
            }
        } else {
            panelForm.classList.remove("border", "border-3", "border-warning");
            panelForm.classList.add("border-0");
            if (btnContraste) {
                btnContraste.innerText = "Alto contraste";
            }
        }
    }

    if (espaciadoTextoActivo) {
        cuerpo.style.letterSpacing = "0.06em";
        cuerpo.style.lineHeight = "1.8";
        if (btnEspaciado) {
            btnEspaciado.innerText = "Espaciado normal";
        }
    } else {
        cuerpo.style.letterSpacing = "normal";
        cuerpo.style.lineHeight = "1.5";
        if (btnEspaciado) {
            btnEspaciado.innerText = "Espaciado texto";
        }
    }

    if (listaUsuarios.length > 0) {
        mostrarUsuarios();
    }
}

async function obtenerUsuarios() {
    var respuesta = await fetch("https://reqres.in/api/users?page=1");
    var datos = await respuesta.json();
    listaUsuarios = [];
    for (let i = 0; i < datos.data.length; i++) {
        var u = datos.data[i];
        listaUsuarios.push({
            id: u.id,
            first_name: u.first_name + " " + u.last_name,
            email: u.email,
            avatar: u.avatar,
            estado: "Activo en turno"
        });
    }
    mostrarUsuarios();
}

async function guardarUsuario() {
    var nombre = document.getElementById("nombre").value;
    var correo = document.getElementById("correo").value;
    var estado = document.getElementById("estadoMuro").value;
    var id = document.getElementById("usuarioId").value;
    var foto = document.getElementById("fotoActual").value;

    if (nombre.trim() === "" || correo.trim() === "") {
        alert("Capture valores correctos y no vacios");
        return;
    }
    if (estado.trim() === "") {
        estado = "Disponible";
    }
    if (foto.trim() === "") {
        foto = "https://reqres.in/img/faces/1-image.jpg";
    }

    var datosUsuario = {
        first_name: nombre,
        email: correo,
        estado: estado
    };

    if (id == "") {
        var respuesta = await fetch("https://reqres.in/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datosUsuario)
        });
        var datosNuevo = await respuesta.json();
        var nuevoRegistro = {
            id: datosNuevo.id || Date.now(),
            first_name: datosNuevo.first_name || nombre,
            email: datosNuevo.email || correo,
            avatar: foto,
            estado: estado
        };
        listaUsuarios.unshift(nuevoRegistro);
        alert("Se registro con éxito el trabajador: " + nuevoRegistro.id);
    } else {
        var respuesta = await fetch("https://reqres.in/api/users/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datosUsuario)
        });
        var usuarioActualizado = await respuesta.json();
        for (let i = 0; i < listaUsuarios.length; i++) {
            if (listaUsuarios[i].id == id) {
                listaUsuarios[i].first_name = usuarioActualizado.first_name || nombre;
                listaUsuarios[i].email = usuarioActualizado.email || correo;
                listaUsuarios[i].estado = estado;
                break;
            }
        }
        alert("Se actualizó con éxito el trabajador");
    }

    mostrarUsuarios();
    limpiarFormulario();
}

async function eliminar(id) {
    var confirmar = confirm("¿Seguro que deseas eliminar el registro: " + id + "?");
    if (!confirmar) {
        return;
    }
    var respuesta = await fetch("https://reqres.in/api/users/" + id, {
        method: "DELETE"
    });
    var nuevoArreglo = [];
    if (respuesta.ok || respuesta.status === 204) {
        for (let i = 0; i < listaUsuarios.length; i++) {
            if (listaUsuarios[i].id != id) {
                nuevoArreglo.push(listaUsuarios[i]);
            }
        }
        listaUsuarios = nuevoArreglo;
        mostrarUsuarios();
        alert("El trabajador se elimino");
    }
}

async function cargaEditar(id) {
    for (let i = 0; i < listaUsuarios.length; i++) {
        if (listaUsuarios[i].id == id) {
            document.getElementById("usuarioId").value = listaUsuarios[i].id;
            document.getElementById("nombre").value = listaUsuarios[i].first_name;
            document.getElementById("correo").value = listaUsuarios[i].email;
            document.getElementById("estadoMuro").value = listaUsuarios[i].estado;
            document.getElementById("fotoActual").value = listaUsuarios[i].avatar;
            document.getElementById("tituloFormulario").innerText = "Actualizar Trabajador";
            document.getElementById("btnGuardar").innerText = "Actualizar";
            break;
        }
    }
}

async function mostrarUsuarios() {
    var contenedor = document.getElementById("contenedorCards");
    var textoBuscar = "";
    var inputBuscar = document.getElementById("buscarUsuario");
    if (inputBuscar) {
        textoBuscar = inputBuscar.value.toLowerCase().trim();
    }
    contenedor.innerHTML = "";

    var baseCard = modoOscuroActivo ? "card h-100 shadow-sm rounded-4 bg-secondary text-white " : "card h-100 shadow-sm rounded-4 bg-white text-dark ";
    var bordeCard = altoContrasteActivo ? "border border-3 border-warning" : "border-0";
    var claseCard = baseCard + bordeCard;
    var visibles = 0;

    for (let i = 0; i < listaUsuarios.length; i++) {
        var usr = listaUsuarios[i];
        var coincideNombre = usr.first_name.toLowerCase().indexOf(textoBuscar) !== -1;
        var coincideCorreo = usr.email.toLowerCase().indexOf(textoBuscar) !== -1;

        if (textoBuscar === "" || coincideNombre || coincideCorreo) {
            visibles++;
            var col = document.createElement("article");
            col.className = "col-12 col-sm-6 col-lg-4";
            col.innerHTML =
                '<section class="' + claseCard + '">' +
                    '<img src="' + usr.avatar + '" class="card-img-top rounded-top-4" alt="Foto de ' + usr.first_name + '" style="height: 210px; object-fit: cover;">' +
                    '<section class="card-body">' +
                        '<span class="badge bg-primary mb-2">' + usr.estado + '</span>' +
                        '<h3 class="h5 card-title fw-bold mb-1">' + usr.first_name + '</h3>' +
                        '<p class="card-text small mb-1">' + usr.email + '</p>' +
                        '<p class="card-text small m-0">ID: ' + usr.id + '</p>' +
                    '</section>' +
                    '<footer class="card-footer bg-transparent border-top-0 d-flex gap-2 pb-3 px-3">' +
                        '<button type="button" class="btn btn-success w-50 fw-semibold" onclick="cargaEditar(' + usr.id + ')">Editar</button>' +
                        '<button type="button" class="btn btn-danger w-50 fw-semibold" onclick="eliminar(' + usr.id + ')">Eliminar</button>' +
                    '</footer>' +
                '</section>';
            contenedor.appendChild(col);
        }
    }

    var badgeContador = document.getElementById("contadorUsuarios");
    if (badgeContador) {
        badgeContador.innerText = visibles;
    }
}

function limpiarFormulario() {
    document.getElementById("usuarioId").value = "";
    document.getElementById("fotoActual").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("estadoMuro").value = "";
    document.getElementById("tituloFormulario").innerText = "Publicar / Editar Trabajador";
    document.getElementById("btnGuardar").innerText = "Guardar";
}

function cerrarSesion() {
    localStorage.removeItem("sesionUsuario");
    window.location.href = "index.html";
}