const EVENTO = {
  novios: 'Ana & Luis',
  fecha: '2027-06-12T17:00:00-06:00',
  fechaTexto: 'Sábado 12 de junio de 2027',
  ceremoniaHora: '17:00',
  ceremoniaLugar: 'Jardín Las Rosas',
  recepcionHora: '19:00',
  lugar: 'Jardín Las Rosas',
  direccion: 'Calle Reforma 123, Colonia Centro, Guadalajara, Jal.',
  vestimenta: 'Vení cómodo y elegante.',
  telefono: '5215512345678',
  email: 'ana.y.luis@example.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jard%C3%ADn+Las+Rosas+Guadalajara',
  mensajeWhatsapp: 'Hola Ana y Luis, confirmo mi asistencia a su boda.'
};

function texto(id, valor) {
  const elemento = document.getElementById(id);
  if (elemento) elemento.textContent = valor;
}

function dosDigitos(valor) {
  return String(valor).padStart(2, '0');
}

function actualizarDatos() {
  texto('novios', EVENTO.novios);
  texto('fecha-resumen', EVENTO.fechaTexto);
  texto('ceremonia-hora', EVENTO.ceremoniaHora);
  texto('ceremonia-lugar', EVENTO.ceremoniaLugar);
  texto('recepcion-hora', EVENTO.recepcionHora);
  texto('lugar-nombre', EVENTO.lugar);
  texto('lugar-direccion', EVENTO.direccion);
  texto('vestimenta-texto', EVENTO.vestimenta);
  texto('footer-novios', EVENTO.novios);

  document.title = `${EVENTO.novios} | Invitación de boda`;

  const whatsapp = document.getElementById('btn-whatsapp');
  if (whatsapp) {
    whatsapp.href = `https://wa.me/${EVENTO.telefono}?text=${encodeURIComponent(EVENTO.mensajeWhatsapp)}`;
  }

  const email = document.getElementById('btn-email');
  if (email) {
    const asunto = encodeURIComponent('Confirmación de asistencia');
    const cuerpo = encodeURIComponent(EVENTO.mensajeWhatsapp);
    email.href = `mailto:${EVENTO.email}?subject=${asunto}&body=${cuerpo}`;
  }

  const maps = document.getElementById('enlace-maps');
  if (maps) maps.href = EVENTO.mapsUrl;
}

function actualizarCuenta() {
  const objetivo = new Date(EVENTO.fecha).getTime();

  function pintar() {
    const restante = objetivo - Date.now();

    if (restante <= 0) {
      texto('dias', '00');
      texto('horas', '00');
      texto('minutos', '00');
      texto('segundos', '00');
      return;
    }

    const segundos = Math.floor(restante / 1000);
    texto('dias', String(Math.floor(segundos / 86400)));
    texto('horas', dosDigitos(Math.floor((segundos % 86400) / 3600)));
    texto('minutos', dosDigitos(Math.floor((segundos % 3600) / 60)));
    texto('segundos', dosDigitos(segundos % 60));
  }

  pintar();
  window.setInterval(pintar, 1000);
}

actualizarDatos();
actualizarCuenta();
