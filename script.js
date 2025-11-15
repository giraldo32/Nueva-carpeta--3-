// Base de datos de productos
const productosDB = [
    // Alimentos
    { id: 1, codigo: 'ALM001', nombre: 'Arroz 1kg', precio: 25.50, categoria: 'alimentos', stock: 50 },
    { id: 2, codigo: 'ALM002', nombre: 'Frijoles 1kg', precio: 32.00, categoria: 'alimentos', stock: 45 },
    { id: 3, codigo: 'ALM003', nombre: 'Aceite 1L', precio: 45.00, categoria: 'alimentos', stock: 30 },
    { id: 4, codigo: 'ALM004', nombre: 'Azúcar 1kg', precio: 28.00, categoria: 'alimentos', stock: 40 },
    { id: 5, codigo: 'ALM005', nombre: 'Sal 1kg', precio: 12.00, categoria: 'alimentos', stock: 60 },
    { id: 6, codigo: 'ALM006', nombre: 'Pasta 500g', precio: 18.50, categoria: 'alimentos', stock: 35 },
    { id: 7, codigo: 'ALM007', nombre: 'Harina 1kg', precio: 22.00, categoria: 'alimentos', stock: 25 },
    { id: 8, codigo: 'ALM008', nombre: 'Atún Lata', precio: 15.00, categoria: 'alimentos', stock: 80 },
    
    // Bebidas
    { id: 9, codigo: 'BEB001', nombre: 'Coca Cola 2L', precio: 38.00, categoria: 'bebidas', stock: 100 },
    { id: 10, codigo: 'BEB002', nombre: 'Agua 1.5L', precio: 12.00, categoria: 'bebidas', stock: 150 },
    { id: 11, codigo: 'BEB003', nombre: 'Jugo Naranja 1L', precio: 28.00, categoria: 'bebidas', stock: 60 },
    { id: 12, codigo: 'BEB004', nombre: 'Leche 1L', precio: 24.00, categoria: 'bebidas', stock: 70 },
    { id: 13, codigo: 'BEB005', nombre: 'Cerveza Lata', precio: 18.00, categoria: 'bebidas', stock: 90 },
    { id: 14, codigo: 'BEB006', nombre: 'Café Instantáneo', precio: 65.00, categoria: 'bebidas', stock: 40 },
    
    // Limpieza
    { id: 15, codigo: 'LIM001', nombre: 'Detergente 1kg', precio: 55.00, categoria: 'limpieza', stock: 45 },
    { id: 16, codigo: 'LIM002', nombre: 'Cloro 1L', precio: 22.00, categoria: 'limpieza', stock: 50 },
    { id: 17, codigo: 'LIM003', nombre: 'Jabón Polvo 500g', precio: 35.00, categoria: 'limpieza', stock: 40 },
    { id: 18, codigo: 'LIM004', nombre: 'Suavizante 1L', precio: 42.00, categoria: 'limpieza', stock: 35 },
    { id: 19, codigo: 'LIM005', nombre: 'Escoba', precio: 75.00, categoria: 'limpieza', stock: 20 },
    { id: 20, codigo: 'LIM006', nombre: 'Trapeador', precio: 65.00, categoria: 'limpieza', stock: 18 },
    
    // Higiene
    { id: 21, codigo: 'HIG001', nombre: 'Shampoo 400ml', precio: 68.00, categoria: 'higiene', stock: 55 },
    { id: 22, codigo: 'HIG002', nombre: 'Jabón Baño 3pz', precio: 32.00, categoria: 'higiene', stock: 70 },
    { id: 23, codigo: 'HIG003', nombre: 'Pasta Dental', precio: 38.00, categoria: 'higiene', stock: 60 },
    { id: 24, codigo: 'HIG004', nombre: 'Papel Higiénico 4pz', precio: 45.00, categoria: 'higiene', stock: 80 },
    { id: 25, codigo: 'HIG005', nombre: 'Desodorante', precio: 52.00, categoria: 'higiene', stock: 45 },
    { id: 26, codigo: 'HIG006', nombre: 'Pañales 20pz', precio: 185.00, categoria: 'higiene', stock: 30 }
];

// Estado de la aplicación
let carrito = [];
let categoriaActual = 'todos';
let descuentoAplicado = 0;
let metodoSeleccionado = 'efectivo';

// Elementos del DOM
const listaProductos = document.getElementById('listaProductos');
const carritoItems = document.getElementById('carritoItems');
const carritoVacio = document.getElementById('carritoVacio');
const subtotalEl = document.getElementById('subtotal');
const ivaEl = document.getElementById('iva');
const descuentoEl = document.getElementById('descuento');
const totalEl = document.getElementById('total');
const buscarInput = document.getElementById('buscarProducto');
const categoriasBtns = document.querySelectorAll('.categoria-btn');
const btnLimpiar = document.getElementById('btnLimpiar');
const btnDescuento = document.getElementById('btnDescuento');
const btnPagar = document.getElementById('btnPagar');

// Modal de Pago
const modalPago = document.getElementById('modalPago');
const modalTicket = document.getElementById('modalTicket');
const btnCancelarPago = document.getElementById('btnCancelarPago');
const btnConfirmarPago = document.getElementById('btnConfirmarPago');
const montoPagadoInput = document.getElementById('montoPagado');
const cambioEl = document.getElementById('cambio');
const metodosBtns = document.querySelectorAll('.metodo-btn');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    actualizarFechaHora();
    setInterval(actualizarFechaHora, 1000);
    mostrarProductos(productosDB);
    actualizarCarrito();
    configurarEventos();
});

// Actualizar fecha y hora
function actualizarFechaHora() {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString('es-MX', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    const hora = ahora.toLocaleTimeString('es-MX');
    
    document.getElementById('fecha').textContent = fecha;
    document.getElementById('hora').textContent = hora;
}

// Mostrar productos
function mostrarProductos(productos) {
    listaProductos.innerHTML = '';
    
    productos.forEach(producto => {
        const stockClase = producto.stock < 20 ? 'stock-bajo' : '';
        const productoCard = document.createElement('div');
        productoCard.className = 'producto-card';
        productoCard.innerHTML = `
            <h3>${producto.nombre}</h3>
            <div class="producto-codigo">${producto.codigo}</div>
            <span class="producto-categoria">${producto.categoria}</span>
            <div class="producto-precio">$${producto.precio.toFixed(2)}</div>
            <div class="producto-stock ${stockClase}">
                Stock: ${producto.stock} unidades
            </div>
        `;
        
        productoCard.addEventListener('click', () => agregarAlCarrito(producto));
        listaProductos.appendChild(productoCard);
    });
}

// Filtrar productos
function filtrarProductos() {
    const busqueda = buscarInput.value.toLowerCase();
    let productosFiltrados = productosDB;
    
    // Filtrar por categoría
    if (categoriaActual !== 'todos') {
        productosFiltrados = productosFiltrados.filter(p => 
            p.categoria === categoriaActual
        );
    }
    
    // Filtrar por búsqueda
    if (busqueda) {
        productosFiltrados = productosFiltrados.filter(p => 
            p.nombre.toLowerCase().includes(busqueda) ||
            p.codigo.toLowerCase().includes(busqueda)
        );
    }
    
    mostrarProductos(productosFiltrados);
}

// Configurar eventos
function configurarEventos() {
    // Búsqueda
    buscarInput.addEventListener('input', filtrarProductos);
    
    // Categorías
    categoriasBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoriasBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            categoriaActual = btn.dataset.categoria;
            filtrarProductos();
        });
    });
    
    // Botones del carrito
    btnLimpiar.addEventListener('click', limpiarCarrito);
    btnDescuento.addEventListener('click', aplicarDescuento);
    btnPagar.addEventListener('click', abrirModalPago);
    
    // Modal de pago
    btnCancelarPago.addEventListener('click', cerrarModalPago);
    btnConfirmarPago.addEventListener('click', confirmarPago);
    
    // Métodos de pago
    metodosBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            metodosBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            metodoSeleccionado = btn.dataset.metodo;
            cambiarMetodoPago(metodoSeleccionado);
        });
    });
    
    // Calcular cambio en tiempo real
    montoPagadoInput.addEventListener('input', calcularCambio);
    
    // Cerrar modales con X
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

// Agregar producto al carrito
function agregarAlCarrito(producto) {
    const itemExistente = carrito.find(item => item.id === producto.id);
    
    if (itemExistente) {
        if (itemExistente.cantidad < producto.stock) {
            itemExistente.cantidad++;
        } else {
            alert(`No hay suficiente stock de ${producto.nombre}`);
            return;
        }
    } else {
        if (producto.stock > 0) {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        } else {
            alert(`${producto.nombre} está agotado`);
            return;
        }
    }
    
    actualizarCarrito();
}

// Actualizar carrito
function actualizarCarrito() {
    carritoItems.innerHTML = '';
    
    if (carrito.length === 0) {
        carritoVacio.style.display = 'block';
        carritoItems.style.display = 'none';
    } else {
        carritoVacio.style.display = 'none';
        carritoItems.style.display = 'block';
        
        carrito.forEach(item => {
            const carritoItem = document.createElement('div');
            carritoItem.className = 'carrito-item';
            carritoItem.innerHTML = `
                <div class="item-info">
                    <div class="item-nombre">${item.nombre}</div>
                    <div class="item-precio-unitario">$${item.precio.toFixed(2)} c/u</div>
                </div>
                <div class="item-controles">
                    <button class="btn-cantidad" onclick="cambiarCantidad(${item.id}, -1)">-</button>
                    <span class="item-cantidad">${item.cantidad}</span>
                    <button class="btn-cantidad" onclick="cambiarCantidad(${item.id}, 1)">+</button>
                </div>
                <div class="item-subtotal">$${(item.precio * item.cantidad).toFixed(2)}</div>
                <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">🗑️</button>
            `;
            carritoItems.appendChild(carritoItem);
        });
    }
    
    actualizarTotales();
}

// Cambiar cantidad
function cambiarCantidad(id, cambio) {
    const item = carrito.find(item => item.id === id);
    const producto = productosDB.find(p => p.id === id);
    
    if (item) {
        const nuevaCantidad = item.cantidad + cambio;
        
        if (nuevaCantidad > 0 && nuevaCantidad <= producto.stock) {
            item.cantidad = nuevaCantidad;
            actualizarCarrito();
        } else if (nuevaCantidad > producto.stock) {
            alert(`No hay suficiente stock. Máximo: ${producto.stock}`);
        } else {
            eliminarDelCarrito(id);
        }
    }
}

// Eliminar del carrito
function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

// Limpiar carrito
function limpiarCarrito() {
    if (carrito.length === 0) return;
    
    if (confirm('¿Estás seguro de limpiar el carrito?')) {
        carrito = [];
        descuentoAplicado = 0;
        actualizarCarrito();
    }
}

// Actualizar totales
function actualizarTotales() {
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const iva = subtotal * 0.16;
    const descuento = subtotal * (descuentoAplicado / 100);
    const total = subtotal + iva - descuento;
    
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    ivaEl.textContent = `$${iva.toFixed(2)}`;
    descuentoEl.textContent = `-$${descuento.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
}

// Aplicar descuento
function aplicarDescuento() {
    if (carrito.length === 0) {
        alert('El carrito está vacío');
        return;
    }
    
    const descuento = prompt('Ingresa el porcentaje de descuento (0-100):', descuentoAplicado);
    
    if (descuento !== null) {
        const descuentoNum = parseFloat(descuento);
        
        if (!isNaN(descuentoNum) && descuentoNum >= 0 && descuentoNum <= 100) {
            descuentoAplicado = descuentoNum;
            actualizarTotales();
        } else {
            alert('Descuento inválido. Debe ser entre 0 y 100.');
        }
    }
}

// Abrir modal de pago
function abrirModalPago() {
    if (carrito.length === 0) {
        alert('El carrito está vacío');
        return;
    }
    
    const total = parseFloat(totalEl.textContent.replace('$', ''));
    document.getElementById('modalTotal').textContent = `$${total.toFixed(2)}`;
    
    // Reset
    montoPagadoInput.value = '';
    cambioEl.textContent = '$0.00';
    document.getElementById('numTarjeta').value = '';
    document.getElementById('refTransferencia').value = '';
    
    modalPago.style.display = 'block';
}

// Cerrar modal de pago
function cerrarModalPago() {
    modalPago.style.display = 'none';
}

// Cambiar método de pago
function cambiarMetodoPago(metodo) {
    document.getElementById('pagoEfectivo').style.display = 'none';
    document.getElementById('pagoTarjeta').style.display = 'none';
    document.getElementById('pagoTransferencia').style.display = 'none';
    
    if (metodo === 'efectivo') {
        document.getElementById('pagoEfectivo').style.display = 'block';
    } else if (metodo === 'tarjeta') {
        document.getElementById('pagoTarjeta').style.display = 'block';
    } else if (metodo === 'transferencia') {
        document.getElementById('pagoTransferencia').style.display = 'block';
    }
}

// Calcular cambio
function calcularCambio() {
    const total = parseFloat(document.getElementById('modalTotal').textContent.replace('$', ''));
    const montoPagado = parseFloat(montoPagadoInput.value) || 0;
    const cambio = montoPagado - total;
    
    if (cambio >= 0) {
        cambioEl.textContent = `$${cambio.toFixed(2)}`;
        cambioEl.style.color = 'var(--success-color)';
    } else {
        cambioEl.textContent = `$${Math.abs(cambio).toFixed(2)} (falta)`;
        cambioEl.style.color = 'var(--danger-color)';
    }
}

// Confirmar pago
function confirmarPago() {
    const total = parseFloat(document.getElementById('modalTotal').textContent.replace('$', ''));
    
    // Validaciones según método de pago
    if (metodoSeleccionado === 'efectivo') {
        const montoPagado = parseFloat(montoPagadoInput.value) || 0;
        
        if (montoPagado < total) {
            alert('El monto pagado es insuficiente');
            return;
        }
    } else if (metodoSeleccionado === 'tarjeta') {
        const numTarjeta = document.getElementById('numTarjeta').value;
        
        if (!numTarjeta || numTarjeta.length < 16) {
            alert('Ingresa un número de tarjeta válido');
            return;
        }
    } else if (metodoSeleccionado === 'transferencia') {
        const refTransferencia = document.getElementById('refTransferencia').value;
        
        if (!refTransferencia) {
            alert('Ingresa el número de referencia');
            return;
        }
    }
    
    // Actualizar stock
    carrito.forEach(item => {
        const producto = productosDB.find(p => p.id === item.id);
        if (producto) {
            producto.stock -= item.cantidad;
        }
    });
    
    // Generar ticket
    generarTicket();
    
    // Cerrar modal de pago
    cerrarModalPago();
}

// Generar ticket
function generarTicket() {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString('es-MX');
    const hora = ahora.toLocaleTimeString('es-MX');
    const folio = 'F' + Date.now().toString().slice(-8);
    
    const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const iva = subtotal * 0.16;
    const descuento = subtotal * (descuentoAplicado / 100);
    const total = subtotal + iva - descuento;
    
    let itemsHTML = '';
    carrito.forEach(item => {
        const subtotalItem = item.precio * item.cantidad;
        itemsHTML += `
            <div class="ticket-item">
                <div class="ticket-item-nombre">
                    ${item.nombre}<br>
                    <small>${item.cantidad} x $${item.precio.toFixed(2)}</small>
                </div>
                <div>$${subtotalItem.toFixed(2)}</div>
            </div>
        `;
    });
    
    const montoPagado = metodoSeleccionado === 'efectivo' 
        ? parseFloat(montoPagadoInput.value) || 0 
        : total;
    const cambio = montoPagado - total;
    
    const ticketHTML = `
        <div class="ticket-header">
            <h3>🏪 ALMACÉN TIENDA</h3>
            <p>RFC: ABC123456XYZ</p>
            <p>Calle Principal #123</p>
            <p>Tel: 555-1234-5678</p>
        </div>
        
        <div class="ticket-info">
            <div>Folio: ${folio}</div>
            <div>Fecha: ${fecha}</div>
            <div>Hora: ${hora}</div>
            <div>Método: ${metodoSeleccionado.toUpperCase()}</div>
        </div>
        
        <div class="ticket-items">
            ${itemsHTML}
        </div>
        
        <div class="ticket-totales">
            <div class="ticket-total-linea">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="ticket-total-linea">
                <span>IVA (16%):</span>
                <span>$${iva.toFixed(2)}</span>
            </div>
            ${descuento > 0 ? `
            <div class="ticket-total-linea">
                <span>Descuento:</span>
                <span>-$${descuento.toFixed(2)}</span>
            </div>
            ` : ''}
            <div class="ticket-total-linea ticket-total">
                <span>TOTAL:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            ${metodoSeleccionado === 'efectivo' ? `
            <div class="ticket-total-linea">
                <span>Pagó con:</span>
                <span>$${montoPagado.toFixed(2)}</span>
            </div>
            <div class="ticket-total-linea">
                <span>Cambio:</span>
                <span>$${cambio.toFixed(2)}</span>
            </div>
            ` : ''}
        </div>
        
        <div class="ticket-footer">
            <p>¡Gracias por su compra!</p>
            <p>Conserve su ticket</p>
            <p>Para cambios presentar ticket dentro de 7 días</p>
        </div>
    `;
    
    document.getElementById('ticket').innerHTML = ticketHTML;
    modalTicket.style.display = 'block';
}

// Imprimir ticket
document.getElementById('btnImprimir').addEventListener('click', () => {
    window.print();
});

// Nueva venta
document.getElementById('btnNuevaVenta').addEventListener('click', () => {
    carrito = [];
    descuentoAplicado = 0;
    metodoSeleccionado = 'efectivo';
    modalTicket.style.display = 'none';
    actualizarCarrito();
    mostrarProductos(productosDB);
});

// Hacer funciones globales
window.cambiarCantidad = cambiarCantidad;
window.eliminarDelCarrito = eliminarDelCarrito;
