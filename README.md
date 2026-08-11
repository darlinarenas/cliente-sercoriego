# Serco Riego · Control de Importaciones V4.1

Versión modular basada en V3 Premium Verificado.

## Probar localmente
IMPORTANTE: no abras `index.html` directamente desde dentro del archivo ZIP de Windows. Al hacerlo, Windows copia temporalmente solo el HTML y las carpetas `assets/` pueden quedar fuera, por lo que la página aparece sin diseño.

1. Extrae TODO el ZIP a una carpeta.
2. Abre esa carpeta en Visual Studio Code.
3. Usa Live Server sobre `index.html`, o abre `index.html` desde la carpeta ya extraída.

## Vercel
El proyecto es estático y no requiere build. La raíz contiene `index.html` y `assets/`.

## Estructura
- `index.html`: estructura principal.
- `assets/css/styles.css`: estilos V3 Premium.
- `assets/js/core/`: configuración, estado, storage y utilidades.
- `assets/js/data/`: datos demo.
- `assets/js/components/`: renderizado y mensajes.
- `assets/js/modules/`: embarques, proveedores y autenticación.
- `assets/js/services/`: PDF/Excel y notificaciones.
- `assets/js/app.js`: eventos e inicialización.

## Acceso demo
- Usuario: `serco`
- Contraseña: `riego2026`

## Verificación
Se validó la carga del diseño y la lógica con navegador automatizado sobre el mismo HTML/CSS/JS modular: login, dashboard, 6 tarjetas, tarjeta `Llega hoy`, navegación al filtro `today` y ficha de embarque. Sin errores JavaScript durante la prueba.
