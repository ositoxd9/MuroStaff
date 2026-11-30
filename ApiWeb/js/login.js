var modoOscuroActivo = false;
var letraGrandeActiva = false;
var altoContrasteActivo = false;
var espaciadoTextoActivo = false;

window.onload = function () {
    cargarPreferenciasUX();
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
    var tarjeta = document.getElementById("tarjetaLogin");
    var btnOscuro = document.getElementById("btnModoOscuro");
    var btnLetra = document.getElementById("btnTamanoLetra");
    var btnContraste = document.getElementById("btnAltoContraste");
    var btnEspaciado = document.getElementById("btnEspaciado");

    if (modoOscuroActivo) {
        cuerpo.classList.remove("bg-light", "text-dark");
        cuerpo.classList.add("bg-dark", "text-light");
        if (tarjeta) {
            tarjeta.classList.remove("bg-white", "text-dark");
            tarjeta.classList.add("bg-secondary", "text-white");
        }
        if (btnOscuro) {
            btnOscuro.innerText = "Modo claro";
        }
    } else {
        cuerpo.classList.remove("bg-dark", "text-light");
        cuerpo.classList.add("bg-light", "text-dark");
        if (tarjeta) {
            tarjeta.classList.remove("bg-secondary", "text-white");
            tarjeta.classList.add("bg-white", "text-dark");
        }
        if (btnOscuro) {
            btnOscuro.innerText = "Modo oscuro";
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

    if (tarjeta) {
        if (altoContrasteActivo) {
            tarjeta.classList.remove("border-0");
            tarjeta.classList.add("border", "border-3", "border-warning");
            if (btnContraste) {
                btnContraste.innerText = "Contraste normal";
            }
        } else {
            tarjeta.classList.remove("border", "border-3", "border-warning");
            tarjeta.classList.add("border-0");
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
}

async function iniciarSesion() {
    var usuarioInput = document.getElementById("usuario").value;
    var contrasenaInput = document.getElementById("contrasena").value;
    var etiquetaError = document.getElementById("errorLogin");
    etiquetaError.innerText = "";
    var credencial = {
        email: usuarioInput,
        password: contrasenaInput,
    };
    try {
        var respuesta = await fetch("https://reqres.in/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credencial),
        });
        var datos = await respuesta.json();
        if (respuesta.ok) {
            localStorage.setItem("sesionUsuario", JSON.stringify({
                token: datos.token,
                email: usuarioInput
            }));
            window.open("indexAdmin.html", "_self");
        } else {
            etiquetaError.innerText = "Error: " + (datos.error || "Credenciales inválidas");
        }
    } catch (error) {
        etiquetaError.innerText = "Error de conexión con el servidor";
    }
}