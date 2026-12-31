# Mi portafolio

Sitio web estático: solo `index.html`, `styles.css` y `script.js`. No requiere instalar nada.

## Cómo abrirlo en VS Code
1. Guarda los 3 archivos en una misma carpeta (por ejemplo `Documentos\portafolio`).
2. En VS Code: **Archivo → Abrir carpeta…** y elige esa carpeta.
3. Instala la extensión **Live Server** (Ritwick Dey), haz clic derecho en `index.html` → **Open with Live Server**. Cada vez que guardes, el navegador se actualiza solo.
   (También puedes hacer doble clic en `index.html` para abrirlo en el navegador.)

## Qué editar
- Busca `✏️ EDITA` (Ctrl+Shift+F) en `index.html`: ahí están tu nombre, textos, proyectos y contacto.
- Colores: cambia `--navy`, `--navy-2` y `--blue` al inicio de `styles.css`.
- Foto: copia `foto.jpg` a la carpeta y reemplaza `<div class="avatar">SP</div>` por `<img src="foto.jpg" alt="Samantha">`.
- CV: el botón "Descargar CV" usa `cv.pdf` (ya incluido). Reemplázalo cuando actualices tu CV.
- Imagen de proyecto: dentro de `<div class="project__img">` pon `<img src="proyecto1.jpg" alt="">`.

## Publicarlo gratis
GitHub Pages, Netlify o Vercel: sube la carpeta y obtendrás una URL pública.
