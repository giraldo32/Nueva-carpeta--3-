# 🏪 Sistema de Cobro para Almacén

Sistema completo de punto de venta (POS) diseñado para almacenes y tiendas pequeñas. Interfaz moderna, intuitiva y completamente funcional para gestionar ventas, cobros y generar tickets.

## ✨ Características

### 🛒 Gestión de Ventas
- **Catálogo de Productos**: 26 productos pre-cargados en 4 categorías
- **Búsqueda Inteligente**: Busca por nombre o código de producto
- **Filtros por Categoría**: Alimentos, Bebidas, Limpieza, Higiene
- **Control de Stock**: Visualización en tiempo real del inventario
- **Carrito Interactivo**: Agrega, modifica cantidades o elimina productos

### 💰 Sistema de Cobro
- **Cálculo Automático**: Subtotal, IVA (16%), descuentos y total
- **Múltiples Métodos de Pago**:
  - 💵 Efectivo (con cálculo automático de cambio)
  - 💳 Tarjeta de crédito/débito
  - 📱 Transferencia bancaria
- **Sistema de Descuentos**: Aplica descuentos porcentuales
- **Validación de Pagos**: Verifica montos y datos antes de confirmar

### 🧾 Generación de Tickets
- **Tickets Profesionales**: Incluyen todos los detalles de la venta
- **Información Completa**: Folio, fecha, hora, productos, totales
- **Función de Impresión**: Imprime tickets directamente
- **Formato Claro**: Diseño tipo ticket de caja registradora

### 📊 Gestión de Inventario
- **Stock en Tiempo Real**: Actualización automática después de cada venta
- **Alertas de Stock Bajo**: Resalta productos con menos de 20 unidades
- **Control de Disponibilidad**: Previene ventas sin stock

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- No requiere instalación de software adicional
- No requiere conexión a internet (funciona offline)

### Pasos para usar

1. **Descarga los archivos**
   - `index.html`
   - `styles.css`
   - `script.js`

2. **Coloca los archivos en la misma carpeta**
   ```
   tu-carpeta/
   ├── index.html
   ├── styles.css
   └── script.js
   ```

3. **Abre el archivo `index.html`**
   - Haz doble clic en `index.html`
   - O arrastra el archivo a tu navegador
   - O haz clic derecho → "Abrir con" → Selecciona tu navegador

4. **¡Listo para usar!** 🎉

## 📖 Guía de Uso

### Realizar una Venta

1. **Selecciona productos**
   - Navega por las categorías o usa el buscador
   - Haz clic en un producto para agregarlo al carrito
   - Ajusta cantidades con los botones + y -

2. **Aplica descuentos (opcional)**
   - Haz clic en el botón "💰 Descuento"
   - Ingresa el porcentaje de descuento (0-100)

3. **Procesar el pago**
   - Haz clic en "💳 Cobrar"
   - Selecciona el método de pago
   - **Para efectivo**: Ingresa el monto recibido (calcula cambio automáticamente)
   - **Para tarjeta**: Ingresa número de tarjeta
   - **Para transferencia**: Ingresa número de referencia
   - Confirma el pago

4. **Generar ticket**
   - El ticket se genera automáticamente
   - Puedes imprimirlo o iniciar una nueva venta

### Funciones Adicionales

- **Limpiar Carrito**: Botón "🗑️ Limpiar" para vaciar el carrito
- **Buscar Productos**: Campo de búsqueda en tiempo real
- **Filtrar por Categoría**: Botones de categoría para filtrado rápido

## 🎨 Características de Diseño

- **Interfaz Moderna**: Diseño limpio y profesional
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Colores Intuitivos**: Código de colores para diferentes acciones
- **Animaciones Suaves**: Transiciones y efectos visuales agradables
- **Fácil de Usar**: Interfaz intuitiva sin curva de aprendizaje

## 📦 Base de Datos de Productos

El sistema incluye 26 productos de ejemplo:

### Alimentos (8 productos)
- Arroz, Frijoles, Aceite, Azúcar, Sal, Pasta, Harina, Atún

### Bebidas (6 productos)
- Coca Cola, Agua, Jugo, Leche, Cerveza, Café

### Limpieza (6 productos)
- Detergente, Cloro, Jabón, Suavizante, Escoba, Trapeador

### Higiene (6 productos)
- Shampoo, Jabón, Pasta Dental, Papel Higiénico, Desodorante, Pañales

## 🔧 Personalización

### Agregar/Modificar Productos

Edita el archivo `script.js` y modifica el array `productosDB`:

```javascript
const productosDB = [
    { 
        id: 1, 
        codigo: 'ALM001', 
        nombre: 'Arroz 1kg', 
        precio: 25.50, 
        categoria: 'alimentos', 
        stock: 50 
    },
    // Agrega más productos aquí
];
```

### Cambiar Porcentaje de IVA

En `script.js`, busca y modifica la línea:

```javascript
const iva = subtotal * 0.16;  // Cambiar 0.16 al porcentaje deseado
```

### Personalizar Información del Negocio

En `script.js`, busca la función `generarTicket()` y modifica:

```javascript
<h3>🏪 TU NOMBRE DE TIENDA</h3>
<p>RFC: TU-RFC-AQUI</p>
<p>Tu Dirección</p>
<p>Tel: Tu Teléfono</p>
```

## 💡 Consejos de Uso

1. **Actualiza el inventario regularmente**: Los productos tienen stock limitado
2. **Imprime tickets**: Conserva registro de todas las ventas
3. **Usa los descuentos sabiamente**: Verifica antes de aplicarlos
4. **Verifica el cambio**: Asegúrate de dar el cambio correcto en pagos en efectivo
5. **Filtra por categoría**: Encuentra productos más rápido

## 🔒 Seguridad y Privacidad

- **Datos Locales**: Toda la información se procesa en tu navegador
- **Sin Servidor**: No envía datos a ningún servidor externo
- **Sin Registro**: No requiere cuentas ni contraseñas
- **100% Offline**: Funciona sin conexión a internet

## 🐛 Solución de Problemas

### El sistema no carga
- Verifica que los 3 archivos estén en la misma carpeta
- Asegúrate de abrir `index.html` con un navegador actualizado
- Revisa la consola del navegador (F12) para errores

### Los productos no aparecen
- Recarga la página (F5)
- Limpia la caché del navegador
- Verifica que `script.js` esté correctamente vinculado

### No se puede imprimir el ticket
- Verifica los permisos de impresión del navegador
- Usa Ctrl+P como alternativa
- Guarda como PDF si la impresora no está disponible

## 📱 Compatibilidad

- ✅ Chrome/Edge (Recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Dispositivos móviles (con pantalla suficiente)

## 🎯 Casos de Uso

Ideal para:
- Tiendas de abarrotes
- Minisupers
- Tiendas de conveniencia
- Papelerías
- Ferreterías
- Farmacias pequeñas
- Cualquier negocio retail pequeño

## 📄 Licencia

Este proyecto es de uso libre. Puedes modificarlo y adaptarlo según tus necesidades.

## 🤝 Contribuciones

Siéntete libre de mejorar el código y agregar nuevas características:
- Sistema de usuarios
- Reportes de ventas
- Base de datos persistente
- Conexión con impresora fiscal
- Sistema de clientes frecuentes
- Control de múltiples cajas

## 📞 Soporte

Si encuentras algún problema o tienes sugerencias:
- Revisa la documentación
- Verifica la consola del navegador
- Prueba en otro navegador

---

**¡Gracias por usar el Sistema de Cobro para Almacén!** 🏪✨

Desarrollado con ❤️ para facilitar la gestión de pequeños negocios.
