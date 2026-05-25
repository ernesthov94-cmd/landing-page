/* ============================================================
   MESA & TIERRA - script.js
   Funcionalidades:
   1. Anio dinamico en el footer
   2. Navbar: clase 'scrolled' al hacer scroll (DOM)
   3. Menu hamburguesa (apertura/cierre, teclado)
   4. Highlight de nav-link activo por seccion visible
   5. Animaciones de entrada con IntersectionObserver
   6. Validacion completa del formulario de reservacion
   7. Contador de caracteres en el textarea
   ============================================================ */

'use strict';

// --- 1. ANIO DINAMICO ------------------------------------------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// --- 2. NAVBAR SCROLLED ----------------------------------------
const navbar = document.getElementById('navbar');

function onScroll() {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // estado inicial


// --- 3. MENU HAMBURGUESA ---------------------------------------
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('nav-links');

function closeMenu() {
  if (!navLinks || !hamburger) return;
  navLinks.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});


// --- 4. ACTIVE LINK AL HACER SCROLL ---------------------------
const sections     = document.querySelectorAll('section[id]');
const allNavLinks  = document.querySelectorAll('.nav-link');

const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    allNavLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObs.observe(s));


// --- 5. ANIMACIONES DE ENTRADA --------------------------------
const animItems = [
  ...document.querySelectorAll('.card'),
  ...document.querySelectorAll('.stat'),
  ...document.querySelectorAll('.value-item'),
  ...document.querySelectorAll('.visual-card'),
  ...document.querySelectorAll('.info-row'),
];

animItems.forEach(el => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(20px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
});

const enterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity   = '1';
    entry.target.style.transform = 'translateY(0)';
    enterObs.unobserve(entry.target);
  });
}, { threshold: 0.12 });

// Observar grupos para animacion escalonada
document.querySelectorAll('.servicios-grid, .nosotros-stats, .nosotros-values, .info-list').forEach(wrapper => {
  const children = wrapper.children;
  const wrapObs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    Array.from(children).forEach((child, i) => {
      setTimeout(() => {
        child.style.opacity   = '1';
        child.style.transform = 'translateY(0)';
      }, i * 90);
    });
    wrapObs.unobserve(wrapper);
  }, { threshold: 0.1 });
  wrapObs.observe(wrapper);
});

// Observar items individuales que no estan en grupos anteriores
animItems.forEach(el => enterObs.observe(el));


// --- 6. VALIDACION DEL FORMULARIO ------------------------------

const form       = document.getElementById('contacto-form');
const btnSubmit  = document.getElementById('btn-submit');
const formSuccess = document.getElementById('form-success');

/** Muestra error en un campo */
function showError(id, msg) {
  const el    = document.getElementById(id);
  const group = el?.closest('.form-group');
  const err   = document.getElementById(`error-${id}`);
  if (group) group.classList.add('has-error');
  if (err)   err.textContent = msg;
}

/** Limpia el error de un campo */
function clearError(id) {
  const el    = document.getElementById(id);
  const group = el?.closest('.form-group');
  const err   = document.getElementById(`error-${id}`);
  if (group) group.classList.remove('has-error');
  if (err)   err.textContent = '';
}

/** Validar el formulario completo. Retorna true si es valido. */
function validateForm() {
  const fields = ['nombre', 'email', 'telefono', 'personas', 'fecha', 'turno', 'mensaje', 'terminos'];
  fields.forEach(clearError);
  formSuccess.textContent = '';
  let valid = true;

  /* --- Nombre --- */
  const nombre = document.getElementById('nombre').value.trim();
  if (!nombre) {
    showError('nombre', 'El nombre es obligatorio.');
    valid = false;
  } else if (nombre.length < 3) {
    showError('nombre', 'Minimo 3 caracteres.');
    valid = false;
  } else if (!/^[\p{L}\s'-]+$/u.test(nombre)) {
    showError('nombre', 'Solo letras y espacios.');
    valid = false;
  }

  /* --- Email --- */
  const email = document.getElementById('email').value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    showError('email', 'El correo es obligatorio.');
    valid = false;
  } else if (!emailRe.test(email)) {
    showError('email', 'Formato invalido (ej. tu@correo.com).');
    valid = false;
  }

  /* --- Telefono (opcional) --- */
  const tel = document.getElementById('telefono').value.trim();
  if (tel) {
    const telClean = tel.replace(/[\s\-\+\(\)]/g, '');
    if (!/^\d{7,15}$/.test(telClean)) {
      showError('telefono', 'Numero invalido (7-15 digitos).');
      valid = false;
    }
  }

  /* --- Personas --- */
  if (!document.getElementById('personas').value) {
    showError('personas', 'Selecciona el numero de personas.');
    valid = false;
  }

  /* --- Fecha --- */
  const fecha = document.getElementById('fecha').value;
  if (!fecha) {
    showError('fecha', 'Selecciona una fecha.');
    valid = false;
  } else {
    const selected = new Date(fecha + 'T00:00:00');
    const today    = new Date(); today.setHours(0,0,0,0);
    if (selected < today) {
      showError('fecha', 'La fecha no puede ser en el pasado.');
      valid = false;
    }
  }

  /* --- Turno --- */
  if (!document.getElementById('turno').value) {
    showError('turno', 'Selecciona un turno.');
    valid = false;
  }

  /* --- Mensaje (opcional, pero con limite) --- */
  const msg = document.getElementById('mensaje').value.trim();
  if (msg.length > 600) {
    showError('mensaje', 'Maximo 600 caracteres.');
    valid = false;
  }

  /* --- Terminos --- */
  if (!document.getElementById('terminos').checked) {
    showError('terminos', 'Debes aceptar el uso de tus datos.');
    valid = false;
  }

  return valid;
}

/* Validacion en tiempo real al salir de cada campo */
const realtimeFields = ['nombre', 'email', 'telefono', 'personas', 'fecha', 'turno', 'mensaje'];
realtimeFields.forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('blur', () => { clearError(id); validateFieldSingle(id); });
  el.addEventListener('input', () => clearError(id));
});
document.getElementById('terminos')?.addEventListener('change', () => clearError('terminos'));

function validateFieldSingle(id) {
  const v = document.getElementById(id).value.trim();
  if (id === 'nombre') {
    if (!v) showError('nombre', 'El nombre es obligatorio.');
    else if (v.length < 3) showError('nombre', 'Minimo 3 caracteres.');
    else if (!/^[\p{L}\s'-]+$/u.test(v)) showError('nombre', 'Solo letras y espacios.');
  }
  if (id === 'email') {
    if (!v) showError('email', 'El correo es obligatorio.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) showError('email', 'Formato invalido.');
  }
  if (id === 'telefono' && v) {
    const c = v.replace(/[\s\-\+\(\)]/g, '');
    if (!/^\d{7,15}$/.test(c)) showError('telefono', 'Numero invalido (7-15 digitos).');
  }
  if (id === 'personas' && !document.getElementById('personas').value) showError('personas', 'Selecciona el numero de personas.');
  if (id === 'fecha') {
    if (!document.getElementById('fecha').value) { showError('fecha', 'Selecciona una fecha.'); return; }
    const sel = new Date(document.getElementById('fecha').value + 'T00:00:00');
    const tod = new Date(); tod.setHours(0,0,0,0);
    if (sel < tod) showError('fecha', 'La fecha no puede ser en el pasado.');
  }
  if (id === 'turno' && !document.getElementById('turno').value) showError('turno', 'Selecciona un turno.');
  if (id === 'mensaje' && v.length > 600) showError('mensaje', 'Maximo 600 caracteres.');
}

/* Envio del formulario */
form?.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm()) {
    const firstErr = form.querySelector('.has-error');
    if (firstErr) {
      firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstErr.querySelector('input, select, textarea')?.focus();
    }
    return;
  }

  btnSubmit.disabled    = true;
  btnSubmit.textContent = 'Confirmando...';

  setTimeout(() => {
    form.reset();
    formSuccess.textContent = 'Reservacion confirmada. Te contactaremos para validar disponibilidad.';
    btnSubmit.textContent   = 'Confirmar reservacion';
    btnSubmit.disabled      = false;
    setTimeout(() => { formSuccess.textContent = ''; }, 7000);
  }, 1400);
});


// --- 7. CONTADOR DE CARACTERES EN TEXTAREA --------------------
const mensajeEl = document.getElementById('mensaje');
if (mensajeEl) {
  const label   = mensajeEl.closest('.form-group').querySelector('label');
  const counter = document.createElement('span');
  counter.style.cssText = 'font-size:0.72rem;color:var(--text-light);float:right;font-weight:400;letter-spacing:0;text-transform:none;';
  counter.textContent = '0 / 600';
  if (label) label.appendChild(counter);

  mensajeEl.addEventListener('input', () => {
    const len = mensajeEl.value.length;
    counter.textContent = `${len} / 600`;
    counter.style.color = len > 550 ? '#c0392b' : 'var(--text-light)';
  });
}

// Fijar fecha minima del input date a hoy
const fechaEl = document.getElementById('fecha');
if (fechaEl) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm   = String(today.getMonth() + 1).padStart(2, '0');
  const dd   = String(today.getDate()).padStart(2, '0');
  fechaEl.min = `${yyyy}-${mm}-${dd}`;
}

console.log('%cMesa & Tierra - script.js listo', 'color: #5c6644; font-weight:bold;');
