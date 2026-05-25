# Mesa & Tierra - Landing Page

Landing page de cocina de autor con ingredientes locales. Proyecto final del curso de Desarrollo Web: implementa manipulacion del DOM, validacion de formularios con JavaScript y publicacion en GitHub Pages.

## Demo publicada

**URL:** `https://ernesthov94-cmd.github.io/landing-page/`

## Descripcion del proyecto

**Mesa & Tierra** es un restaurante de cocina de autor ubicado en la Colonia Escalon, San Salvador. Esta landing page presenta su historia, carta de servicios y un formulario de reservacion con validacion completa en JavaScript.

## Secciones incluidas

| # | Seccion | Descripcion |
|---|---------|-------------|
| 1 | Hero | Titulo tipografico, subtitulo, dos CTA y visual animado con tags flotantes |
| 2 | Navbar | Fija con scroll, anclas a secciones y menu hamburguesa para movil |
| 3 | Nosotros | Historia del restaurante, valores, estadisticas y calificacion |
| 4 | Servicios | 6 tarjetas con CSS Grid, hover effects y badges |
| 5 | Formulario | 7 campos con validacion JS: nombre, email, telefono, personas, fecha, turno y terminos |
| 6 | Footer | Redes, mapa de navegacion, anio dinamico y creditos |

## Estructura del repositorio

```text
mesa-y-tierra/
|-- index.html     -> HTML semantico con todas las secciones
|-- styles.css     -> Estilos: variables CSS, Grid, Flexbox, animaciones, responsive
|-- script.js      -> DOM, validacion de formulario, animaciones JS
|-- README.md      -> Documentacion del proyecto
```

## Tecnologias

- **HTML5** semantico (`<nav>`, `<section>`, `<footer>`, `<form>`)
- **CSS3**: variables custom, Grid, Flexbox, `@keyframes`, `backdrop-filter`, media queries
- **JavaScript ES6+**: `IntersectionObserver`, validacion con regex, manipulacion del DOM
- **Google Fonts**: Cormorant Garamond + DM Sans
- **GitHub Pages**: hosting gratuito y despliegue desde rama `main`

## Funcionalidades JavaScript

| Funcionalidad | Descripcion |
|---|---|
| Navbar scrolled | Agrega `.scrolled` al `<nav>` cuando `scrollY > 50` |
| Anio dinamico | `new Date().getFullYear()` en el footer |
| Hamburguesa | Toggle de clases, `aria-expanded`, bloqueo de scroll del body |
| Active link | `IntersectionObserver` resalta el enlace de la seccion visible |
| Animaciones | `IntersectionObserver` con `opacity` y `translateY` escalonado |
| Fecha minima | Bloquea fechas pasadas en el `<input type="date">` automaticamente |
| Contador | Muestra caracteres escritos en el textarea en tiempo real |

## Validacion del formulario

| Campo | Tipo | Reglas |
|---|---|---|
| Nombre | Requerido | Minimo 3 caracteres, solo letras y espacios |
| Email | Requerido | Formato valido con regex |
| Telefono | Opcional | Si se llena: 7-15 digitos |
| Personas | Requerido | Seleccion de lista desplegable |
| Fecha | Requerido | No puede ser fecha pasada |
| Turno | Requerido | Seleccion de lista desplegable |
| Mensaje | Opcional | Maximo 600 caracteres |
| Terminos | Requerido | Checkbox de consentimiento |

Caracteristicas adicionales:

- Validacion en tiempo real al salir de cada campo (`blur`)
- Limpieza de error al comenzar a escribir (`input`)
- Scroll automatico al primer campo con error
- Estado de carga (`Confirmando...`) durante el envio simulado
- Mensaje de exito con auto-limpieza a los 7 segundos

## Publicar en GitHub Pages

```bash
git init mesa-y-tierra
cd mesa-y-tierra
git add .
git commit -m "init: crear estructura base del proyecto"
git remote add origin https://github.com/TU-USUARIO/mesa-y-tierra.git
git branch -M main
git push -u origin main
```

Luego en GitHub: **Settings -> Pages -> Source: main / (root) -> Save**

## Creditos

Proyecto desarrollado como actividad evaluada del curso de Desarrollo Web.

- **Diseno y desarrollo:** [Tu Nombre]
- **Institucion:** [Nombre de tu institucion]
- **Anio:** 2024
