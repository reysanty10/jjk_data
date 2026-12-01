# ⛩️ Códice Jujutsu — Compendio del Sistema de Hechicería

Aplicación web estática diseñada como una enciclopedia técnica sobre el sistema de poder de **Jujutsu Kaisen**, enfocada en los fundamentos de la energía maldita, técnicas rituales, expansiones de dominio y votos vinculantes.

---

## 📋 Características

* **Fundamentos de la Hechicería:** Explicaciones detalladas sobre *Juryoku* (Energía Maldita), *Kokusen* (Destello Negro), Técnica Maldita Inversa y técnicas anti-dominio.
* **Catálogo de Técnicas Rituales:** Registro de técnicas innatas, heredadas y de espíritus malditos junto con sus portadores conocidos.
* **Extensiones de Dominio:** Clasificación por tipo de barrera (cerrada, abierta, incompleta o no letal) y análisis de su golpe garantizado.
* **Ataduras y Votos Vinculantes:** Detalle sobre Restricciones Celestiales y contratos de energía maldita.
* **Buscador en Tiempo Real:** Filtrado instantáneo por nombre de técnica, usuario, dominio o concepto.
* **Arquitectura Desacoplada:** Toda la información reside en un archivo JSON independiente (`data.json`), facilitando su mantenimiento y escalabilidad sin tocar la lógica ni los estilos.

---

## 🗂️ Estructura del Proyecto

```text
/
├── index.html   # Estructura semántica y modales nativos (<dialog>)
├── styles.css   # Estilos responsivos con CSS Grid y variables personalizadas
├── app.js       # Lógica de consulta asíncrona (fetch), filtrado y renderizado
├── data.json    # Base de datos estructurada en formato JSON
└── README.md    # Documentación del proyecto
```

---

## 🚀 Cómo ejecutarlo en local

Dado que el proyecto utiliza `fetch()` para cargar `data.json`, los navegadores bloquean la lectura si abres `index.html` directamente desde el explorador de archivos (`file://`) por políticas de seguridad (**CORS**).

Para ejecutarlo correctamente en tu computadora:

1. Clona o descarga este repositorio:
   ```bash
   git clone https://github.com/tu-usuario/tu-repositorio.git
   ```
2. Ábrelo con **Visual Studio Code** y utiliza la extensión **Live Server** (clic derecho en `index.html` → *Open with Live Server*).
3. O bien, levanta un servidor local rápido desde la terminal en la carpeta del proyecto:
   ```bash
   # Con Python 3
   python -m http.server 8000

   # O con Node.js
   npx serve
   ```
4. Abre `http://localhost:8000` en tu navegador.

---

## 🌐 Despliegue en GitHub Pages

1. Sube todos los archivos (`index.html`, `styles.css`, `app.js`, `data.json`) a la raíz de tu repositorio en GitHub.
2. Ve a **Settings** → **Pages**.
3. En **Build and deployment**, selecciona la rama `main` y la carpeta `/ (root)`, y guarda los cambios.
4. Accede al enlace público generado (`https://tu-usuario.github.io/tu-repositorio/`).

---

## 🛠️ Cómo agregar más contenido

Para añadir nuevas técnicas, dominios o votos vinculantes, edita únicamente el archivo `data.json` respetando la estructura de cada arreglo:

```json
{
  "nombre": "Nombre de la Técnica",
  "tipo": "Técnica Innata",
  "usuarios": ["Nombre del Usuario"],
  "resumen": "Descripción breve para la tarjeta.",
  "explicacion": "Explicación completa que se mostrará al abrir el modal."
}
```

---

## 📄 Créditos y Aviso Legal

Proyecto creado con **HTML5, CSS3 y JavaScript puro (Vanilla JS)** con fines educativos y de práctica de desarrollo web. *Jujutsu Kaisen* y todos sus conceptos pertenecen a **Gege Akutami** y **Shueisha**.