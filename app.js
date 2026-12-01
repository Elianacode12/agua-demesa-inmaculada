// NUMERO DE WHATSAPP DE LA FABRICA
// Reemplazar las X por el numero real.

const WHATSAPP_FABRICA = "5493804684056";


// CARRITO

const carrito = [];

const contador = document.getElementById("contadorCarrito");
const fondoModal = document.getElementById("fondoModal");
const listaCarrito = document.getElementById("listaCarrito");
const totalPedido = document.getElementById("totalPedido");
const enviarPedido = document.getElementById("enviarPedido");


// CONTROLES DE CANTIDAD

document.querySelectorAll(".selector-cantidad").forEach(selector => {

    const salida = selector.querySelector("output");

    selector.querySelector(".restar").addEventListener("click", () => {

        salida.textContent = Math.max(
            1,
            Number(salida.textContent) - 1
        );

    });

    selector.querySelector(".sumar").addEventListener("click", () => {

        salida.textContent = Number(salida.textContent) + 1;

    });

});



// AGREGAR PRODUCTOS

document.querySelectorAll(".agregar-carrito").forEach(boton => {

    boton.addEventListener("click", () => {

        const tarjeta = boton.closest(".tarjeta-producto");

        const cantidad = Number(
            tarjeta.querySelector("output").textContent
        );

        const id = boton.dataset.id;
        const nombre = boton.dataset.nombre;

        // TOMAR EL PRECIO DE LA TARJETA
        const precioTexto = tarjeta.querySelector(
            ".precio-producto"
        );

        const precio = precioTexto
            ? Number(precioTexto.textContent.replace(/[^\d]/g, ""))
            : 0;

        if (!precio || !Number.isFinite(precio)) {

            alert("Este producto todavía no tiene un precio válido.");

            return;

        }

        const existente = carrito.find(item => item.id === id);

        if (existente) {

            existente.cantidad += cantidad;
            existente.precio = precio;

        } else {

            carrito.push({
                id: id,
                nombre: nombre,
                cantidad: cantidad,
                precio: precio
            });

        }

        actualizarCarrito();

        boton.textContent = "¡Agregado!";

        setTimeout(() => {

            boton.textContent = "Agregar al carrito";

        }, 1100);

    });

});

// FORMATO DE PRECIOS

function formatearPrecio(valor) {

    return "$" + Number(valor || 0).toLocaleString("es-AR");

}


// ACTUALIZAR CARRITO

function actualizarCarrito() {

    const unidades = carrito.reduce(
        (suma, item) => suma + item.cantidad,
        0
    );

    const total = carrito.reduce(
        (suma, item) => suma + (item.cantidad * item.precio),
        0
    );

    contador.textContent = unidades;

    totalUnidades.textContent =
        "Cantidad de productos: " + unidades;

    totalPedido.textContent =
        "Total del pedido: " + formatearPrecio(total);

    enviarPedido.disabled = carrito.length === 0;


    if (carrito.length === 0) {

        listaCarrito.innerHTML =
            "<p>Tu carrito está vacío.</p>";

        return;

    }


    listaCarrito.innerHTML = carrito.map((item, indice) => {

        const subtotal = item.cantidad * item.precio;

        return `

            <div class="item-carrito">

                <div class="detalle-item">

                    <strong>${escapar(item.nombre)}</strong>

                    <p>Cantidad: ${item.cantidad}</p>

                    <p>
                        Precio unitario:
                        ${formatearPrecio(item.precio)}
                    </p>

                    <p>
                        Subtotal:
                        <strong>${formatearPrecio(subtotal)}</strong>
                    </p>

                </div>

                <button data-quitar="${indice}">
                    Quitar
                </button>

            </div>

        `;

    }).join("");


    document.querySelectorAll("[data-quitar]").forEach(boton => {

        boton.addEventListener("click", () => {

            carrito.splice(
                Number(boton.dataset.quitar),
                1
            );

            actualizarCarrito();

        });

    });

}


// PROTEGER TEXTO

function escapar(texto) {

    return texto.replace(/[&<>"']/g, caracter => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[caracter]);

}


// ABRIR CARRITO

document.getElementById("abrirCarrito")
.addEventListener("click", () => {

    fondoModal.classList.add("visible");

});


// CERRAR CARRITO

function cerrarCarrito() {

    fondoModal.classList.remove("visible");

}

document.getElementById("cerrarCarrito")
.addEventListener("click", cerrarCarrito);


fondoModal.addEventListener("click", evento => {

    if (evento.target === fondoModal) {

        cerrarCarrito();

    }

});


// ENVIAR PEDIDO POR WHATSAPP

enviarPedido.addEventListener("click", () => {

    if (carrito.length === 0) return;

    if (WHATSAPP_FABRICA.includes("X")) {

        alert("Configurá el número de WhatsApp.");

        return;

    }

    const total = carrito.reduce(
        (suma, item) => suma + (item.cantidad * item.precio),
        0
    );


    const detalle = carrito.map(item => {

        const subtotal = item.cantidad * item.precio;

        return `
${item.nombre}
Cantidad: ${item.cantidad}
Precio unitario: ${formatearPrecio(item.precio)}
Subtotal: ${formatearPrecio(subtotal)}
        `;

    }).join("\n");


    const mensaje =
`Hola, quiero realizar el siguiente pedido:

${detalle}

TOTAL DEL PEDIDO: ${formatearPrecio(total)}

¡Muchas gracias!`;


    window.open(
        `https://wa.me/${WHATSAPP_FABRICA}?text=${encodeURIComponent(mensaje)}`,
        "_blank"
    );

});


// MENU PARA CELULARES

const menuMovil = document.getElementById("menuMovil");

const navegacion = document.getElementById("navegacion");


menuMovil.addEventListener("click", () => {

    const abierto = navegacion.classList.toggle("abierta");

    menuMovil.setAttribute(
        "aria-expanded",
        String(abierto)
    );

});


navegacion.querySelectorAll("a").forEach(enlace => {

    enlace.addEventListener("click", () => {

        navegacion.classList.remove("abierta");

        menuMovil.setAttribute("aria-expanded", "false");

    });

});