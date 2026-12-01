// HU16 · Formulario de contacto: valida los campos y envía los datos a la función
// de Netlify (/api/contacto), que los guarda en la tabla "contactos" de la base de datos.
const formulario = document.getElementById('formulario-contacto');
const estado = document.getElementById('estado-contacto');
const botonEnviar = formulario.querySelector('button[type="submit"]');
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function mostrarError(campo, mensaje) {
  document.getElementById('error-' + campo).textContent = mensaje;
  formulario.elements[campo].closest('.formulario__campo')
    .classList.toggle('formulario__campo--error', Boolean(mensaje));
}

function validar(datos) {
  const errores = {};
  if (datos.nombre.length < 2) errores.nombre = 'Escribe tu nombre.';
  if (!CORREO_VALIDO.test(datos.correo)) errores.correo = 'Escribe un correo válido.';
  if (datos.mensaje.length < 10) errores.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
  return errores;
}

function mostrarEstado(texto, tipo) {
  estado.textContent = texto;
  estado.className = 'formulario__estado' + (tipo ? ' formulario__estado--' + tipo : '');
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const datos = {
    nombre: formulario.elements.nombre.value.trim(),
    correo: formulario.elements.correo.value.trim(),
    mensaje: formulario.elements.mensaje.value.trim(),
    sitio_web: formulario.elements.sitio_web.value,
  };

  const errores = validar(datos);
  ['nombre', 'correo', 'mensaje'].forEach((campo) => mostrarError(campo, errores[campo] || ''));
  if (Object.keys(errores).length > 0) {
    mostrarEstado('Revisa los campos marcados.', 'error');
    return;
  }

  botonEnviar.disabled = true;
  mostrarEstado('Enviando…');
  try {
    const respuesta = await fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    const resultado = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok) throw new Error(resultado.error || 'No se pudo enviar el mensaje.');
    formulario.reset();
    mostrarEstado('¡Gracias! Tu mensaje fue enviado.', 'ok');
  } catch (error) {
    mostrarEstado(error.message || 'No se pudo enviar el mensaje. Intenta de nuevo.', 'error');
  } finally {
    botonEnviar.disabled = false;
  }
});
