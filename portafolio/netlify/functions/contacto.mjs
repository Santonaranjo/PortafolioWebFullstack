// HU16 · Función de Netlify que guarda los mensajes del formulario en la base de datos.
// Recibe POST /api/contacto con { nombre, correo, mensaje } y lo inserta en la tabla
// "contactos" de Supabase (PostgreSQL) mediante su API REST.
// Variables de entorno (se configuran en Netlify, nunca en el código):
//   SUPABASE_URL  → URL del proyecto, p. ej. https://xxxx.supabase.co
//   SUPABASE_KEY  → clave "anon" del proyecto (la tabla solo permite insertar)

const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const respuesta = (estado, cuerpo) =>
  new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: { 'Content-Type': 'application/json' },
  });

export function validar(datos) {
  const nombre = String(datos.nombre ?? '').trim();
  const correo = String(datos.correo ?? '').trim();
  const mensaje = String(datos.mensaje ?? '').trim();
  if (nombre.length < 2 || nombre.length > 100) return { error: 'El nombre debe tener entre 2 y 100 caracteres.' };
  if (!CORREO_VALIDO.test(correo) || correo.length > 150) return { error: 'El correo no es válido.' };
  if (mensaje.length < 10 || mensaje.length > 1000) return { error: 'El mensaje debe tener entre 10 y 1000 caracteres.' };
  return { contacto: { nombre, correo, mensaje } };
}

export default async (req) => {
  if (req.method !== 'POST') return respuesta(405, { error: 'Método no permitido.' });

  let datos;
  try {
    datos = await req.json();
  } catch {
    return respuesta(400, { error: 'Datos inválidos.' });
  }

  // Campo trampa: si un bot lo llena, se responde como si todo saliera bien y no se guarda.
  if (datos.sitio_web) return respuesta(200, { ok: true });

  const { error, contacto } = validar(datos);
  if (error) return respuesta(400, { error });

  const { SUPABASE_URL, SUPABASE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_KEY) return respuesta(500, { error: 'El formulario no está configurado.' });

  const guardado = await fetch(`${SUPABASE_URL}/rest/v1/contactos`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(contacto),
  });

  if (!guardado.ok) {
    console.error('Error al guardar el contacto:', guardado.status, await guardado.text());
    return respuesta(502, { error: 'No se pudo guardar el mensaje. Intenta de nuevo.' });
  }
  return respuesta(201, { ok: true });
};

export const config = { path: '/api/contacto' };
