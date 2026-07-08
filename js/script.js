window.onload = function () {

    alert("🏡 ¡Bienvenido a SafeHome AI!");

    const nombre = localStorage.getItem("nombreUsuario");

    if(nombre){

        document.getElementById("nombreUsuario").innerHTML = nombre;
        document.getElementById("nombrePerfil").innerHTML = nombre;
        document.getElementById("saludo").innerHTML = "¡Hola, " + nombre + "! 👋";
        document.querySelector(".foto-perfil").innerHTML = nombre.charAt(0).toUpperCase();

    }

};
const botonEscanear = document.getElementById("btnEscanear");
const modal = document.getElementById("modalEscaner");
const cancelar = document.getElementById("btnCancelar");
const analizar = document.getElementById("btnAnalizar");
const subir = document.getElementById("btnSubir");
const inputImagenes = document.getElementById("inputImagenes");

console.log(botonEscanear);

botonEscanear.addEventListener("click", function () {
    modal.style.display = "flex";
});

cancelar.addEventListener("click", function () {
    modal.style.display = "none";
});

analizar.addEventListener("click", function () {

    document.getElementById("progresoIA").style.display = "block";

    const barra = document.getElementById("barraInterna");
    const estado = document.getElementById("textoEstado");

    let progreso = 0;

    const mensajes = [
        "📷 Procesando imágenes...",
        "🏠 Detectando habitaciones...",
        "📐 Generando modelo 3D...",
        "🔍 Detectando grietas...",
        "🟢 Analizando zonas seguras...",
        "⚠️ Calculando nivel de riesgo..."
    ];

    let paso = 0;

    const intervalo = setInterval(function () {

        progreso += 20;

        barra.style.width = progreso + "%";

        if (paso < mensajes.length) {
            estado.innerHTML = mensajes[paso];
            paso++;
        }

        if (progreso >= 100) {

            clearInterval(intervalo);

            estado.innerHTML = "✅ ¡Análisis completado!";
        }

    }, 1000);

});

subir.addEventListener("click", function () {
    inputImagenes.click();
});

inputImagenes.addEventListener("change", function () {

    if (inputImagenes.files.length > 0) {

        subir.innerHTML = "✅ " + inputImagenes.files.length + " imágenes seleccionadas";

    }

});

const btnDetalles = document.getElementById("btnDetalles");
const modalDetalles = document.getElementById("modalDetalles");
const cerrarDetalles = document.getElementById("cerrarDetalles");

btnDetalles.addEventListener("click", function(){

    modalDetalles.style.display = "flex";

});

cerrarDetalles.addEventListener("click", function(){

    modalDetalles.style.display = "none";

});
const modalMenu = document.getElementById("modalMenu");
const tituloModal = document.getElementById("tituloModal");
const contenidoModal = document.getElementById("contenidoModal");
const cerrarMenu = document.getElementById("cerrarMenu");

cerrarMenu.addEventListener("click", function(){

    modalMenu.style.display = "none";

});

function abrirModal(titulo, contenido){

    tituloModal.innerHTML = titulo;

    contenidoModal.innerHTML = contenido;

    modalMenu.style.display = "flex";

}

document.getElementById("menuVivienda").onclick=function(){

abrirModal("🏡 Mi vivienda",

`
<p><b>Dirección:</b> Piura, Perú</p>

<p><b>Tipo:</b> Vivienda familiar</p>

<p><b>Pisos:</b> 2</p>

<p><b>Estado:</b> Bueno</p>
`);

};

document.getElementById("menuGuias").onclick=function(){

abrirModal("📖 Guías",

`
<ul>

<li>✔ Qué hacer antes de un sismo.</li>

<li>✔ Cómo identificar grietas.</li>

<li>✔ Preparar mochila de emergencia.</li>

</ul>
`);

};

document.getElementById("menuHistorial").onclick=function(){

abrirModal("🕒 Historial",

`
<p>📅 08/07/2026 - Riesgo moderado.</p>

<p>📅 20/06/2026 - Riesgo bajo.</p>

`);
};

document.getElementById("menuCuenta").onclick=function(){

const nombre=document.getElementById("nombreUsuario").innerHTML;

abrirModal("👤 Mi cuenta",

`
<p><b>Usuario:</b> ${nombre}</p>

<p><b>Plan:</b> Premium ⭐</p>

<p><b>Estado:</b> Cuenta activa ✅</p>

<p><b>Viviendas analizadas:</b> 1</p>

`);

};
document.getElementById("menuSeguras").onclick=function(){

abrirModal("🟢 Zonas seguras",

`
<p>🟢 Sala</p>

<p>🟢 Cocina</p>

<p>🟡 Dormitorio</p>

<p>🔴 Patio</p>

`);

};

document.getElementById("menuMejoras").onclick=function(){

abrirModal("🛠 Plan de mejoras",

`
<ul>

<li>✔ Reforzar muros.</li>

<li>✔ Revisar techo.</li>

<li>✔ Impermeabilizar paredes.</li>

</ul>

`);

};

document.getElementById("menuAnalisis").onclick=function(){

document.getElementById("modalDetalles").style.display="flex";

};
document.getElementById("campana").onclick=function(){

alert("🔔 No tienes nuevas notificaciones.");

};