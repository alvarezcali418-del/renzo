document.addEventListener('DOMContentLoaded', () => {
    // Definimos los precios de las entradas
    const precios = {
        'general': 10,
        'dia-completo': 25,
        'vip': 50
    };

    // Obtenemos los elementos del DOM que vamos a necesitar
    const form = document.getElementById('reserva-form');
    const alertContainer = document.getElementById('alert-container');

    // Manejador del evento 'submit' del formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue

        // Limpiamos el contenedor de alertas
        alertContainer.innerHTML = '';
        alertContainer.className = '';

        // Obtenemos los valores de los campos del formulario
        const nombre = document.getElementById('nombre').value.trim();
        const cantidad = parseInt(document.getElementById('cantidad').value, 10);
        const tipoEntrada = document.getElementById('tipo-entrada').value;
        const codigoDescuento = document.getElementById('codigo-descuento').value.trim();

        // --- 1. Validación ---
        // Validamos que el nombre no esté vacío
        if (nombre === '') {
            mostrarAlerta('Por favor, ingresa tu nombre.', 'error');
            return;
        }

        // Validamos que la cantidad sea un número válido y mayor a 0
        if (isNaN(cantidad) || cantidad <= 0) {
            mostrarAlerta('La cantidad de entradas debe ser un número mayor a cero.', 'error');
            return;
        }

        // --- 2. Cálculo del total ---
        let precioBase = precios[tipoEntrada];
        let total = precioBase * cantidad;

        // Aplicamos el descuento si el código es correcto
        if (codigoDescuento.toUpperCase() === 'FILM10') {
            total = total * 0.90; // Aplicamos el 10% de descuento
        }
        
        // --- 3. Mostrar Resultados ---
        const mensajeConfirmacion = `¡Hola, ${nombre}! El total a pagar por ${cantidad} entrada(s) de tipo ${tipoEntrada.replace('-', ' ')} es de $${total.toFixed(2)}. ¡Gracias por tu reserva!`;
        
        mostrarAlerta(mensajeConfirmacion, 'success');
    });

    /**
     * Muestra un mensaje de alerta en la página.
     * @param {string} mensaje El mensaje a mostrar.
     * @param {string} tipo El tipo de alerta ('error' o 'success').
     */
    function mostrarAlerta(mensaje, tipo) {
        alertContainer.textContent = mensaje;
        if (tipo === 'error') {
            alertContainer.classList.add('alert-error');
        } else if (tipo === 'success') {
            alertContainer.classList.add('alert-success');
        }
    }
});