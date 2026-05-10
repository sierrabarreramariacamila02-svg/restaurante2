// Variables globales
let contadorDeProductos = 0;                                    // Contador numérico
let spanContador = document.getElementById('cart-count');      // Elemento del contador en la navbar
let botonesAgregar = document.querySelectorAll('.order-btn');  // Todos los botones
let mensajeToast = document.getElementById('toast');           // Elemento del toast

// Función para agregar producto al carrito
function agregarProducto(evento) {
    // Prevenir comportamiento por defecto del botón
    evento.preventDefault();
    
    // 1. Incrementar el contador
    contadorDeProductos = contadorDeProductos + 1;
    
    // 2. Actualizar el texto del span
    spanContador.textContent = contadorDeProductos;
    
    // 3. Cambiar el estilo del contador para indicar cambio
    spanContador.style.transform = 'scale(1.2)';
    setTimeout(function() {
        spanContador.style.transform = 'scale(1)';
    }, 200);
}

// Agregar evento click a todos los botones
botonesAgregar.forEach(function(boton) {
    boton.addEventListener('click', agregarProducto);
});

// Transición suave para el contador
spanContador.style.transition = 'transform 0.2s ease-in-out';