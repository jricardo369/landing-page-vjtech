(function () {
  'use strict';

  var DICT = {
    es: {
      common: {
        skip: 'Saltar al contenido',
        splash: { label: 'Cargando VJTech', sr: 'Cargando VJTech', kicker: 'AGENCIA DE SOFTWARE — WEB · MOBILE · CLOUD' },
        nav: { home: 'Inicio', services: 'Servicios', projects: 'Proyectos', cases: 'Casos', process: 'Proceso', plans: 'Planes', contact: 'Contacto', quote: 'Cotizar ↗', main: 'Principal', mobile: 'Principal móvil', open: 'Abrir menú', close: 'Cerrar menú', brand: 'VJTech inicio' },
        lang: { toggle: 'English', short: 'EN', switch: 'Cambiar a inglés' },
        wa: { label: 'Escríbenos por WhatsApp (abre en nueva pestaña)', text: 'WhatsApp', newTab: ' (abre en nueva pestaña)' },
        footer: {
          servicesTitle: 'SERVICIOS',
          servicesBody: 'Desarrollo web · Apps móviles<br>Landings · Sistemas web para negocio<br>Invitaciones virtuales · One-pages',
          contactTitle: 'CONTACTO',
          vjTitle: 'VJTECH',
          vjBody: 'Agencia de software. Páginas, apps y sistemas a medida.',
          privacy: 'Privacidad',
          terms: 'Términos',
          back: 'Volver arriba ↑'
        }
      },
      home: {
        meta: {
          title: 'VJTech — Desarrollo web, móvil y apps a medida',
          description: 'VJTech crea landings, páginas web, one-pages, invitaciones virtuales y apps o sistemas a medida con copy, diseño y deploy rápido.',
          ogTitle: 'VJTech — Desarrollo web, móvil y apps a medida',
          ogDescription: 'Landings, páginas web, one-pages, invitaciones y apps a medida con copy, diseño y deploy rápido. Cotiza tu proyecto y recibe alcance y precio fijo.',
          twTitle: 'VJTech — Desarrollo web, móvil y apps a medida',
          twDescription: 'Landings, páginas web, one-pages, invitaciones y apps a medida con copy, diseño y deploy rápido. Cotiza tu proyecto y recibe alcance y precio fijo.'
        },
        hero: {
          kicker: 'AGENCIA EN MÉXICO — WEB · APPS · SISTEMAS',
          h1a: 'CONSTRUIMOS',
          h1b: 'SOFTWARE QUE VENDE.',
          sub: 'Landings, sitios, one-pages e invitaciones para darte a conocer y vender; apps y sistemas para operar mejor. Alcance cerrado, entregas semanales, 30 días de soporte y {{priceNote}}.',
          cta: 'Cotizar mi proyecto ↗',
          plans: 'Ver planes',
          wa: '¿Prefieres hablar? Escríbenos por WhatsApp',
          c1t: 'VENTAS',
          c1d: 'Landing o web para recibir solicitudes y pedidos',
          c2t: 'PRESENCIA',
          c2d: 'One-page o invitación lista en días',
          c3t: 'OPERACIÓN',
          c3d: 'App o sistema para citas, clientes e inventario',
          note: 'Elegimos la tecnología según tu objetivo.',
          techLabel: 'Tecnologías'
        },
        marquee: 'DESARROLLO WEB ✳ APPS MÓVILES ✳ LANDINGS ✳ INVITACIONES VIRTUALES ✳ ONE-PAGES ✳ SISTEMAS ERP ✳ UI/UX ✳ APIS ✳&nbsp;',
        services: { label: '01 / SERVICIOS — LO QUE HACEMOS', h2a: 'ELIGE EL SERVICIO QUE', h2b: 'RESUELVE TU OBJETIVO.', intro: 'Vendes, quieres darte a conocer o necesitas ordenar tu operación: aquí hay una opción. Si no sabes cuál elegir, describe tu objetivo y te la recomendamos.' },
        projects: {
          label: '02 / EJEMPLOS — ALCANCE POR TIPO',
          h2: 'DEL LANDING AL SISTEMA COMPLETO.',
          intro: 'Ejemplos de lo que podemos construir, no resultados de clientes. Filtra por tipo para ver el alcance.',
          filterLabel: 'Filtrar proyectos',
          all: 'Todos',
          web: 'Web',
          mobile: 'Móvil',
          sistema: 'Sistemas',
          status: 'Mostrando {{count}} proyectos: {{filter}}.'
        },
        process: { label: '03 / PROCESO — CÓMO TRABAJAMOS', h2: 'CLARO. RÁPIDO. SIN HUMO.' },
        cases: { label: '04 / CASOS REALES — SISTEMAS EN PRODUCCIÓN', h2a: 'SISTEMAS REALES QUE YA', h2b: 'OPERAN.', intro: 'Apps reales que administran citas, lugares, paquetes y usuarios todos los días.', cta: 'Cotizar un proyecto así ↗' },
        plans: {
          label: '05 / PLANES — PRECIOS BASE, ALCANCE CLARO',
          h2: 'UN PLAN PARA CADA ETAPA.',
          intro: '{{PriceNote}}. El alcance final, la vigencia de 15 días y el anticipo del 50% se confirman en la cotización por escrito. Dominio, hosting y SSL se cotizan aparte si los necesitas.',
          landing: { title: 'Landing', price: 'Desde {{price:4999}}', f0: '1 landing page', f1: 'Copy enfocado en conversión + diseño + deploy', f2: 'Formulario + botón a WhatsApp', f3: 'Hosting y SSL no incluidos (se revisan y cotizan si se necesitan)', cta: 'Solicitar plan Landing desde {{price:4999}} ↗' },
          business: { title: 'Negocio · Web', price: 'Desde {{price:12999}}', f0: 'Página web 5 secciones', f1: 'Panel para editar textos e imágenes', f2: 'SEO on-page + GA4 con tu cuenta', f3: 'Hosting y SSL no incluidos (se revisan y cotizan si se necesitan)', cta: 'Solicitar plan Web desde {{price:12999}} ↗' },
          custom: { title: 'A medida', price: 'Cotizar', f0: 'App móvil o sistema ERP', f1: 'API + base de datos', f2: 'Soporte prioritario', f3: 'Hosting y SSL no incluidos (se revisan y cotizan si se necesitan)', cta: 'Solicitar cotización a medida ↗' }
        },
        contact: {
          label: '06 / CONTACTO — COTIZA TU PROYECTO',
          h2: 'CUÉNTANOS QUÉ QUIERES CONSTRUIR.',
          title: 'Solicitar cotización',
          errSummary: 'Revisa: ',
          goalLabel: '1 · ¿Qué quieres lograr?',
          goalPlaceholder: 'Ej. tengo una cafetería y quiero pedidos por WhatsApp; no sé si necesito landing o web.',
          dataTitle: '2 · Tus datos',
          nameLabel: 'Tu nombre',
          namePlaceholder: 'Tu nombre',
          emailLabel: 'Tu correo',
          waLabel: 'WhatsApp (opcional)',
          waPlaceholder: '55 1234 5678',
          typeLabel: '3 · Tipo de proyecto (opcional)',
          typeHint: 'Si aún no sabes cuál elegir, describe tu objetivo y te recomendamos la opción más adecuada.',
          honeypot: 'No llenar',
          submit: 'Enviar solicitud ↗',
          waFallback: 'Continuar por WhatsApp',
          defaultMsg: 'Completa el formulario y te contactaremos en 1 día hábil. Tus datos solo se usan para responder tu solicitud.',
          privacy: 'Al enviar aceptas el',
          privacyLink: 'Aviso de Privacidad',
          quick: 'Opciones rápidas',
          unknown: 'Aún no lo sé / recomiéndame',
          detailTag: 'TE AYUDAMOS A ELEGIR',
          detailTitle: 'Cuéntanos tu objetivo',
          detailBody: 'Describe qué vendes o qué quieres organizar y te proponemos la opción más adecuada.',
          examples: 'Ejemplos con panel:'
        },
        community: { h2a: 'CÓDIGO LIMPIO.', h2pre: 'ENTREGA ', h2b: 'RÁPIDA.', body: 'Web, móvil y sistemas. Un equipo para todo tu producto digital.', cta: 'Cotizar mi proyecto ↗' },
        faq: { title: 'PREGUNTAS FRECUENTES.' }
      },
      service: {
        s1: { title: 'Páginas web', desc: 'Sitios institucionales rápidos y optimizados para SEO.', tag: 'WEB / 01', p0: 'Diseño a medida', p1: 'SEO + Analytics', p2: 'Panel administrable', ex0: 'Restaurante o café', ex1: 'Clínica o consultorio', ex2: 'Inmobiliaria', ex3: 'Empresa de servicios' },
        s2: { title: 'Landing pages', desc: 'Páginas de conversión para campañas y lanzamientos.', tag: 'LANDING / 02', p0: 'Textos que venden', p1: 'Formulario + botón a WhatsApp', p2: 'A/B testing' },
        s3: { title: 'One-page de presentación', desc: 'Una sola página para portafolio o marca personal: quién eres, qué ofreces y cómo contactarte.', tag: 'ONE-PAGE / 03', p0: 'Perfil + portafolio', p1: 'Botones a WhatsApp/redes', p2: 'Lista en 2–4 días' },
        s4: { title: 'Apps móviles a medida', desc: 'Apps híbridas con Ionic: iOS y Android con una sola base de código.', tag: 'MOBILE / IONIC 04', p0: 'Ionic + Angular', p1: 'Push + login', p2: 'Publicación en tiendas' },
        s5: { title: 'Apps web para gestión', desc: 'Sistemas para citas, inventario, ventas, clientes y más.', tag: 'SISTEMA / 05', p0: 'Dashboard + roles', p1: 'Base de datos', p2: 'Reportes' },
        s6: { title: 'Desarrollo web + APIs', desc: 'Front en Angular, back y APIs para escalar tu producto.', tag: 'FULLSTACK / ANGULAR 06', p0: 'Angular + Node', p1: 'API REST', p2: 'Cloud deploy' },
        s7: { title: 'Invitaciones virtuales', desc: 'Invitaciones web sencillas para bodas, XV años, cumpleaños y eventos.', tag: 'EXPRESS / 07', p0: 'Diseño temático', p1: 'Confirma por WhatsApp', p2: 'Lista en 2–4 días' },
        cta: 'Cotizar {{service}} ↗'
      },
      project: {
        type: { web: 'WEB', mobile: 'MÓVIL', sistema: 'SISTEMA' },
        t0: 'Landing inmobiliaria', m0: 'WEB · FORMULARIO + WHATSAPP',
        t1: 'App citas barbería', m1: 'MOBILE · IONIC',
        t2: 'ERP taller mecánico', m2: 'SISTEMA · INVENTARIO + VENTAS',
        t3: 'Web restaurante + reservas', m3: 'WEB · RESERVAS',
        t4: 'App delivery local', m4: 'MOBILE · IONIC + GPS',
        t5: 'Dashboard ventas', m5: 'SISTEMA · REPORTES',
        t6: 'Invitación boda digital', m6: 'WEB · EXPRESS 2–4 DÍAS',
        t7: 'One-page de presentación personal', m7: 'WEB · PERFIL + CONTACTO',
        cta: 'Cotizar un proyecto así ↗'
      },
      step: {
        t0: 'Descubrimiento', d0: 'Llamada de 30 min, alcance y cotización clara.',
        t1: 'Diseño', d1: 'Prototipo en 3-5 días, 2 rondas de ajustes.',
        t2: 'Desarrollo', d2: 'Entregas semanales, código limpio y testeado.',
        t3: 'Deploy + soporte', d3: 'Publicamos, medimos y acompañamos.'
      },
      faq: {
        q0: '¿Cuánto tarda una landing?', a0: 'De 5 a 7 días hábiles a partir de que recibimos el anticipo, los textos finales y las imágenes. Incluye 2 rondas de ajustes.',
        q1: '¿En cuánto tiempo responden?', a1: 'Te respondemos por correo en 1 día hábil con una primera orientación. La cotización por escrito se envía después de la llamada de descubrimiento.',
        q2: '¿Los precios incluyen impuestos?', a2: 'No. Los precios publicados son {{taxNote}}; el monto final se desglosa en la cotización por escrito.',
        q3: '¿El precio incluye hosting, dominio y SSL?', a3: 'No. El precio cubre el desarrollo y el deploy en el entorno que nos proporciones. Si quieres que VJTech te gestione dominio, hosting y SSL, los cotizamos por separado antes de iniciar.',
        q4: '¿No sé qué servicio necesito?', a4: 'Cuéntanos qué vendes o qué quieres organizar. Con esa información te proponemos la opción más adecuada dentro de la cotización.',
        q5: '¿Trabajan con PYMEs o marcas personales?', a5: 'Sí. Hacemos desde one-pages e invitaciones hasta webs administrables, apps y sistemas para negocios con operación.',
        q6: '¿Cómo se paga?', a6: '50% al aceptar la cotización y 50% contra entrega y publicación. Las cotizaciones tienen vigencia de 15 días naturales.',
        q7: '¿Hacen apps para iOS y Android?', a7: 'Sí, con Ionic + Angular: una sola base, dos tiendas.',
        q8: '¿Qué incluye un sistema para negocios?', a8: 'Dashboard, roles, base de datos, reportes y capacitación.',
        q9: '¿Qué cubre el soporte de 30 días?', a9: 'La corrección de defectos del entregable. Los cambios de contenido o nuevas funciones se cotizan por separado.',
        q10: '¿Qué pasa si cancelo?', a10: 'Si cancelas antes de iniciar, devolvemos el anticipo menos 15% por gastos administrativos. Si el trabajo ya inició, se factura el avance realizado según los términos.',
        q11: '¿Cómo empezamos?', a11: 'Escríbenos con tu objetivo. Agendamos una llamada de 30 minutos y te enviamos alcance y precio fijo por escrito.'
      },
      case: {
        c0: { tag: 'CROSSFIT · APP', desc: 'App para un box de Crossfit: control de citas, usuarios y paquetes en un solo lugar.', p0: 'Control de citas', p1: 'Usuarios y membresías', p2: 'Paquetes' },
        c1: { tag: 'CYCLING · APP', desc: 'App para estudio de cycling: gestión de lugares por clase, paquetes y usuarios.', p0: 'Lugares por clase', p1: 'Paquetes', p2: 'Usuarios' },
        c2: { tag: 'BARRE · APP', desc: 'App para estudio de barre: gestión de lugares por clase, paquetes y usuarios.', p0: 'Lugares por clase', p1: 'Paquetes', p2: 'Usuarios' },
        c3: { tag: 'CONSEJERÍA · BACKOFFICE', desc: 'Sistema documental: gestión de files, envío de correos y mensajes de texto, reportes y usuarios por rol.', p0: 'Gestión de files', p1: 'Correos + SMS', p2: 'Reportes y roles' },
        logoEmpty: 'ESPACIO PARA LOGO'
      },
      form: {
        errName: 'Escribe tu nombre (mínimo 2 caracteres).',
        errEmail: 'Escribe un correo válido.',
        errService: 'Elige un servicio válido.',
        errDescNoService: 'Cuéntanos un poco más para recomendarte (mínimo 20 caracteres).',
        errDescService: 'Cuéntanos un poco más (mínimo 10 caracteres).',
        errLabel: { fName: 'Tu nombre', fMail: 'Tu correo', fService: 'Tipo de proyecto', fMsg: 'Describe tu proyecto' },
        sendingBtn: 'Enviando…',
        sendingMsg: 'Enviando solicitud…',
        pending: 'Listo {{name}}, tu solicitud quedó lista. Estamos terminando el envío automático; envíala por WhatsApp y te respondemos en 1 día hábil.',
        success: 'Listo {{name}}, recibimos tu solicitud de "{{type}}". Te responderemos por correo en 1 día hábil.',
        failure: 'No se pudo enviar. Revisa tu conexión o continúa por WhatsApp.',
        planSelected: 'Plan {{plan}} seleccionado. Completa tus datos para cotizarlo.'
      },
      planPrefix: {
        Landing: 'Me interesa el plan Landing desde {{price:4999}}.',
        'Negocio Web': 'Me interesa el plan Negocio Web desde {{price:12999}}: página de 5 secciones con panel.',
        'A medida': 'Me interesa un proyecto a medida: app o sistema web.',
        fallback: 'Me interesa el plan {{plan}}.'
      },
      wa: {
        prefillUrl: 'https://wa.me/523521007318?text=Hola%20VJTech%2C%20quiero%20cotizar%20un%20proyecto',
        hello: 'Hola VJTech, quiero cotizar un proyecto.',
        notProvided: 'No proporcionado',
        body: '{{hello}}\nNombre: {{name}}\nCorreo: {{email}}\nWhatsApp: {{wa}}\nTipo: {{type}}\nDescripción: {{desc}}'
      },
      priv: {
        meta: { title: 'Aviso de Privacidad — VJTech', description: 'Aviso de privacidad de VJTech: qué datos recabamos del formulario de cotización, para qué los usamos y cómo ejercer tus derechos ARCO.' },
        kicker: 'AVISO DE PRIVACIDAD — LFPDPPP',
        h1a: 'AVISO DE', h1b: 'PRIVACIDAD.',
        sub: 'Última actualización: 4 de octubre de 2026. Lee este aviso antes de enviarnos tus datos desde el formulario de cotización.',
        tocLabel: 'Contenido del aviso',
        label: 'CONTENIDO — LEE POR SECCIONES',
        toc: { t1: '1 · Responsable', t2: '2 · Datos que recabamos', t3: '3 · Finalidades', t4: '4 · Transferencias', t5: '5 · Derechos ARCO', t6: '6 · Cookies y medición', t7: '7 · Seguridad', t8: '8 · Cambios al aviso' },
        s1: { h: '1 · Responsable de tus datos', p: 'VJTech, con correo de contacto <strong>hola@vjtech.mx</strong>, es responsable del tratamiento de los datos personales que nos compartas a través de este sitio, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).', small: 'Para solicitar el domicilio del responsable o más información sobre el tratamiento de tus datos, escríbenos a hola@vjtech.mx.' },
        s2: { h: '2 · Datos que recabamos', intro: 'Únicamente los que escribes en el formulario de cotización:', note: 'El envío automático está en su etapa final. Mientras tanto, el formulario prepara tu solicitud y puedes enviarla por WhatsApp; cuando el backend esté activo, los datos viajarán por HTTPS a nuestro servidor.', noSensitive: 'No recabamos datos sensibles (salud, religión, opiniones políticas, etc.). Si los incluyes por error en la descripción, los eliminaremos al detectarlos.', li0: 'Nombre', li1: 'Correo electrónico', li2: 'WhatsApp (opcional)', li3: 'Tipo de servicio de tu interés', li4: 'Descripción de tu proyecto' },
        s3: { h: '3 · Para qué usamos tus datos', primary: '<strong>Finalidades primarias</strong> (necesarias para atenderte):', p0: 'Responder tu solicitud y enviarte la cotización.', p1: 'Dar seguimiento a la conversación comercial.', secondary: '<strong>Finalidades secundarias</strong> (opcionales): enviarte información de nuestros servicios. Puedes oponerte en cualquier momento escribiendo a <strong>hola@vjtech.mx</strong>.' },
        s4: { h: '4 · Transferencias', p: 'No vendemos ni transferimos tus datos a terceros con fines comerciales. Los proveedores de infraestructura y medición (Google Fonts y Google Analytics 4, cuando esté activo) pueden procesar datos técnicos como la IP para entregar y medir el sitio. Solo compartiremos información con autoridades cuando lo exija la ley.', geo: 'Para mostrar el sitio en el idioma y la moneda según tu país o tu selección consultamos el servicio ipapi.co con tu IP; solo usamos el código de país y lo conservamos en el almacenamiento de la sesión.' },
        s5: { h: '5 · Tus derechos ARCO', p: 'Tienes derecho a <strong>Acceder, Rectificar, Cancelar u Oponerte</strong> al tratamiento de tus datos, así como a revocar tu consentimiento. Para ejercerlos:', li0: 'Escríbenos a <strong>hola@vjtech.mx</strong> con el asunto "Derechos ARCO".', li1: 'Indica tu nombre, el dato sobre el que ejerces el derecho y un medio para responderte.', li2: 'Respondemos en un máximo de <strong>20 días hábiles</strong>.' },
        s6: { h: '6 · Cookies y medición', p: 'Google Analytics 4 permanece desactivado hasta que configuremos el ID de medición; cuando se active, respetará "No rastrear" (Do Not Track). Google Fonts se carga desde Google para mostrar las tipografías. Consulta también las políticas de esos proveedores.' },
        s7: { h: '7 · Seguridad', p: 'Protegemos tus datos con transmisión cifrada (HTTPS), validación de formularios, control anti-spam y almacenamiento mínimo: no conservamos tu nombre, correo ni descripción en tu navegador más allá de la sesión necesaria.' },
        s8: { h: '8 · Cambios a este aviso', p: 'Publicaremos aquí cualquier actualización con su fecha. El uso del formulario después de un cambio implica tu aceptación del aviso vigente.' },
        ctaBack: 'Volver y cotizar ↗', ctaHome: 'Ir al inicio'
      },
      terms: {
        meta: { title: 'Términos y Condiciones — VJTech', description: 'Términos y condiciones de VJTech: alcance de servicios, cotizaciones, pagos, tiempos de entrega, propiedad intelectual, cancelaciones y soporte.' },
        kicker: 'TÉRMINOS Y CONDICIONES DEL SERVICIO',
        h1a: 'TÉRMINOS Y', h1b: 'CONDICIONES.',
        sub: 'Última actualización: 4 de octubre de 2026. Al solicitar una cotización o contratar un servicio, te pedimos leer estos términos. El alcance final quedará reflejado en la cotización aceptada.',
        tocLabel: 'Contenido de los términos',
        label: 'CONTENIDO — LEE POR SECCIONES',
        toc: { t1: '1 · Servicios', t2: '2 · Cotizaciones y pagos', t3: '3 · Tiempos de entrega', t4: '4 · Lo que necesitamos de ti', t5: '5 · Propiedad intelectual', t6: '6 · Cancelaciones', t7: '7 · Soporte y garantía', t8: '8 · Responsabilidad', t9: '9 · Contacto' },
        s1: { h: '1 · Servicios', p: 'VJTech ofrece desarrollo de páginas web, landing pages, one-pages de presentación, invitaciones virtuales, apps móviles y sistemas web a medida. El alcance exacto de cada proyecto se define por escrito en la cotización aceptada: lo que está en la cotización es lo que entregamos.' },
        s2: { h: '2 · Cotizaciones y pagos', li0: 'Las cotizaciones tienen una vigencia de <strong>15 días naturales</strong>.', li1: 'Los precios publicados (ej. Landing desde {{price:4999}}, Negocio Web desde {{price:12999}}) son {{taxNote}} y puntos de partida; pueden ajustarse según el alcance final.', li2: 'El trabajo inicia con un <strong>anticipo del 50%</strong>; el 50% restante se liquida contra entrega y publicación.', li3: 'Los precios no incluyen dominio, hosting ni licencias de terceros, salvo que la cotización lo indique.' },
        s3: { h: '3 · Tiempos de entrega', p: 'Los tiempos publicados son estimados (ej. landing de 5 a 7 días, invitaciones de 2 a 4 días) y corren a partir de que recibimos el anticipo <strong>y</strong> todo el material del cliente (textos finales, imágenes, accesos). Cada ronda de ajustes adicional fuera de las incluidas puede extender la entrega.' },
        s4: { h: '4 · Lo que necesitamos de ti', li0: 'Entregar material a tiempo y con derechos de uso (textos, fotos, logos).', li1: 'Designar una persona que apruebe avances en máximo <strong>3 días hábiles</strong>.', li2: 'No usar los entregables para fines ilícitos ni que infrinjan derechos de terceros.' },
        s5: { h: '5 · Propiedad intelectual', p: 'Al liquidar el pago total, te cedemos los derechos de uso del entregable final (diseño y código hecho a medida para tu proyecto). Conservamos el derecho de mostrar el trabajo en nuestro portafolio, salvo acuerdo escrito en contra. Las herramientas, librerías y componentes propios de VJTech siguen siendo nuestros.' },
        s6: { h: '6 · Cancelaciones', li0: 'Si cancelas antes de iniciar, te devolvemos el anticipo menos <strong>15%</strong> por gastos administrativos.', li1: 'Si cancelas con el trabajo iniciado, el anticipo no es reembolsable y se factura el avance realizado.', li2: 'Si nosotros no podemos entregar lo cotizado, te devolvemos el 100% del anticipo.' },
        s7: { h: '7 · Soporte y garantía', p: 'Toda entrega incluye <strong>30 días de soporte</strong> para corregir defectos de lo entregado, sin costo. No cubre cambios de alcance, contenido nuevo, ni fallas causadas por terceros (hosting, dominio, plugins externos) o por modificaciones que hagas al código. Vencido el plazo, ofrecemos planes mensuales opcionales.' },
        s8: { h: '8 · Responsabilidad', p: 'Nuestra responsabilidad se limita al monto pagado por el servicio. No respondemos por daños indirectos, lucro cesante ni por interrupciones de servicios de terceros (registradores de dominio, hosting, tiendas de apps, WhatsApp, pasarelas de pago).' },
        s9: { h: '9 · Contacto y legislación', p: 'Para dudas sobre estos términos escríbenos a <strong>hola@vjtech.mx</strong>. Estos términos se rigen por las leyes de México; cualquier controversia se someterá a los tribunales competentes de La Piedad, Michoacán.', small: 'Para aclaraciones sobre estos términos o su alcance, escríbenos a hola@vjtech.mx.' },
        ctaBack: 'Volver y cotizar ↗', ctaPrivacy: 'Ver aviso de privacidad'
      }
    },
    en: {
      common: {
        skip: 'Skip to content',
        splash: { label: 'Loading VJTech', sr: 'Loading VJTech', kicker: 'SOFTWARE AGENCY — WEB · MOBILE · CLOUD' },
        nav: { home: 'Home', services: 'Services', projects: 'Projects', cases: 'Cases', process: 'Process', plans: 'Plans', contact: 'Contact', quote: 'Get a quote ↗', main: 'Main', mobile: 'Mobile menu', open: 'Open menu', close: 'Close menu', brand: 'VJTech home' },
        lang: { toggle: 'Español', short: 'ES', switch: 'Switch to Spanish' },
        wa: { label: 'Message us on WhatsApp (opens in a new tab)', text: 'WhatsApp', newTab: ' (opens in a new tab)' },
        footer: {
          servicesTitle: 'SERVICES',
          servicesBody: 'Web development · Mobile apps<br>Landing pages · Business web systems<br>Virtual invitations · One-pages',
          contactTitle: 'CONTACT',
          vjTitle: 'VJTECH',
          vjBody: 'Software agency. Custom pages, apps and systems.',
          privacy: 'Privacy',
          terms: 'Terms',
          back: 'Back to top ↑'
        }
      },
      home: {
        meta: {
          title: 'VJTech — Web, mobile and custom app development',
          description: 'VJTech builds landing pages, websites, one-pages, virtual invitations and custom apps or systems with copy, design and fast deployment.',
          ogTitle: 'VJTech — Web, mobile and custom app development',
          ogDescription: 'Landing pages, websites, one-pages, invitations and custom apps with copy, design and fast deployment. Get a fixed-scope, fixed-price quote.',
          twTitle: 'VJTech — Web, mobile and custom app development',
          twDescription: 'Landing pages, websites, one-pages, invitations and custom apps with copy, design and fast deployment. Get a fixed-scope, fixed-price quote.'
        },
        hero: {
          kicker: 'AGENCY IN MEXICO — WEB · APPS · SYSTEMS',
          h1a: 'WE BUILD',
          h1b: 'SOFTWARE THAT SELLS.',
          sub: 'Landing pages, sites, one-pages and invitations to get discovered and sell; apps and systems to run operations better. Fixed scope, weekly deliveries, 30 days of support and {{priceNote}}.',
          cta: 'Quote my project ↗',
          plans: 'View plans',
          wa: 'Prefer to talk? Message us on WhatsApp',
          c1t: 'SALES',
          c1d: 'Landing page or website to receive requests and orders',
          c2t: 'PRESENCE',
          c2d: 'One-page or invitation ready in days',
          c3t: 'OPERATIONS',
          c3d: 'App or system for bookings, clients and inventory',
          note: 'We choose the technology based on your goal.',
          techLabel: 'Technologies'
        },
        marquee: 'WEB DEVELOPMENT ✳ MOBILE APPS ✳ LANDING PAGES ✳ VIRTUAL INVITATIONS ✳ ONE-PAGES ✳ ERP SYSTEMS ✳ UI/UX ✳ APIs ✳&nbsp;',
        services: { label: '01 / SERVICES — WHAT WE DO', h2a: 'CHOOSE THE SERVICE THAT', h2b: 'SOLVES YOUR GOAL.', intro: 'You want to sell, get discovered or bring order to your operations: there is an option here. If you are not sure which one, describe your goal and we will recommend it.' },
        projects: {
          label: '02 / EXAMPLES — SCOPE BY TYPE',
          h2: 'FROM LANDING PAGE TO FULL SYSTEM.',
          intro: 'Examples of what we can build, not client results. Filter by type to see the scope.',
          filterLabel: 'Filter projects',
          all: 'All',
          web: 'Web',
          mobile: 'Mobile',
          sistema: 'Systems',
          status: 'Showing {{count}} projects: {{filter}}.'
        },
        process: { label: '03 / PROCESS — HOW WE WORK', h2: 'CLEAR. FAST. NO FLUFF.' },
        cases: { label: '04 / REAL CASES — SYSTEMS IN PRODUCTION', h2a: 'REAL SYSTEMS ALREADY', h2b: 'RUNNING.', intro: 'Real apps that manage bookings, seats, packages and users every day.', cta: 'Quote a project like this ↗' },
        plans: {
          label: '05 / PLANS — BASE PRICES, CLEAR SCOPE',
          h2: 'A PLAN FOR EVERY STAGE.',
          intro: '{{PriceNote}}. Final scope, the 15-day validity and the 50% deposit are confirmed in the written quote. Domain, hosting and SSL are quoted separately if needed.',
          landing: { title: 'Landing', price: 'From {{price:4999}}', f0: '1 landing page', f1: 'Conversion-focused copy + design + deployment', f2: 'Form + WhatsApp button', f3: 'Hosting and SSL not included (reviewed and quoted if needed)', cta: 'Request Landing plan from {{price:4999}} ↗' },
          business: { title: 'Business · Web', price: 'From {{price:12999}}', f0: '5-section website', f1: 'Panel to edit text and images', f2: 'On-page SEO + GA4 with your account', f3: 'Hosting and SSL not included (reviewed and quoted if needed)', cta: 'Request Web plan from {{price:12999}} ↗' },
          custom: { title: 'Custom', price: 'Get a quote', f0: 'Mobile app or ERP system', f1: 'API + database', f2: 'Priority support', f3: 'Hosting and SSL not included (reviewed and quoted if needed)', cta: 'Request a custom quote ↗' }
        },
        contact: {
          label: '06 / CONTACT — QUOTE YOUR PROJECT',
          h2: 'TELL US WHAT YOU WANT TO BUILD.',
          title: 'Request a quote',
          errSummary: 'Please check: ',
          goalLabel: '1 · What do you want to achieve?',
          goalPlaceholder: 'E.g. I own a coffee shop and want WhatsApp orders; I am not sure if I need a landing page or a website.',
          dataTitle: '2 · Your details',
          nameLabel: 'Your name',
          namePlaceholder: 'Your name',
          emailLabel: 'Your email',
          waLabel: 'WhatsApp (optional)',
          waPlaceholder: '55 1234 5678',
          typeLabel: '3 · Project type (optional)',
          typeHint: 'If you are not sure which one to pick, describe your goal and we will recommend the best option.',
          honeypot: 'Do not fill in',
          submit: 'Send request ↗',
          waFallback: 'Continue on WhatsApp',
          defaultMsg: 'Complete the form and we will contact you within 1 business day. Your data is only used to answer your request.',
          privacy: 'By submitting you accept the',
          privacyLink: 'Privacy Notice',
          quick: 'Quick options',
          unknown: 'I am not sure / recommend one',
          detailTag: 'WE HELP YOU CHOOSE',
          detailTitle: 'Tell us your goal',
          detailBody: 'Describe what you sell or what you want to organize and we will suggest the best option.',
          examples: 'Examples with panel:'
        },
        community: { h2a: 'CLEAN CODE.', h2pre: 'FAST ', h2b: 'DELIVERY.', body: 'Web, mobile and systems. One team for your whole digital product.', cta: 'Quote my project ↗' },
        faq: { title: 'FREQUENTLY ASKED QUESTIONS.' }
      },
      service: {
        s1: { title: 'Websites', desc: 'Fast institutional sites optimized for SEO.', tag: 'WEB / 01', p0: 'Custom design', p1: 'SEO + Analytics', p2: 'Editable panel', ex0: 'Restaurant or café', ex1: 'Clinic or practice', ex2: 'Real estate agency', ex3: 'Service company' },
        s2: { title: 'Landing pages', desc: 'Conversion pages for campaigns and launches.', tag: 'LANDING / 02', p0: 'Copy that sells', p1: 'Form + WhatsApp button', p2: 'A/B testing' },
        s3: { title: 'Presentation one-page', desc: 'A single page for a portfolio or personal brand: who you are, what you offer and how to reach you.', tag: 'ONE-PAGE / 03', p0: 'Profile + portfolio', p1: 'WhatsApp/social buttons', p2: 'Ready in 2–4 days' },
        s4: { title: 'Custom mobile apps', desc: 'Hybrid apps with Ionic: iOS and Android from one codebase.', tag: 'MOBILE / IONIC 04', p0: 'Ionic + Angular', p1: 'Push + login', p2: 'Store publishing' },
        s5: { title: 'Web apps for management', desc: 'Systems for bookings, inventory, sales, clients and more.', tag: 'SYSTEM / 05', p0: 'Dashboard + roles', p1: 'Database', p2: 'Reports' },
        s6: { title: 'Web development + APIs', desc: 'Angular front end, back end and APIs to scale your product.', tag: 'FULLSTACK / ANGULAR 06', p0: 'Angular + Node', p1: 'REST API', p2: 'Cloud deployment' },
        s7: { title: 'Virtual invitations', desc: 'Simple web invitations for weddings, birthdays, quinceañeras and events.', tag: 'EXPRESS / 07', p0: 'Themed design', p1: 'RSVP via WhatsApp', p2: 'Ready in 2–4 days' },
        cta: 'Quote {{service}} ↗'
      },
      project: {
        type: { web: 'WEB', mobile: 'MOBILE', sistema: 'SYSTEM' },
        t0: 'Real estate landing page', m0: 'WEB · FORM + WHATSAPP',
        t1: 'Barbershop booking app', m1: 'MOBILE · IONIC',
        t2: 'Auto repair shop ERP', m2: 'SYSTEM · INVENTORY + SALES',
        t3: 'Restaurant website + reservations', m3: 'WEB · RESERVATIONS',
        t4: 'Local delivery app', m4: 'MOBILE · IONIC + GPS',
        t5: 'Sales dashboard', m5: 'SYSTEM · REPORTS',
        t6: 'Digital wedding invitation', m6: 'WEB · EXPRESS 2–4 DAYS',
        t7: 'Personal one-page profile', m7: 'WEB · PROFILE + CONTACT',
        cta: 'Quote a project like this ↗'
      },
      step: {
        t0: 'Discovery', d0: '30-minute call, scope and a clear quote.',
        t1: 'Design', d1: 'Prototype in 3–5 days, 2 revision rounds.',
        t2: 'Development', d2: 'Weekly deliveries, clean and tested code.',
        t3: 'Deploy + support', d3: 'We publish, measure and stay with you.'
      },
      faq: {
        q0: 'How long does a landing page take?', a0: '5 to 7 business days after we receive the deposit, final copy and images. It includes 2 revision rounds.',
        q1: 'How fast do you reply?', a1: 'We reply by email within 1 business day with a first orientation. The written quote follows the discovery call.',
        q2: 'Do prices include tax?', a2: 'No. Published prices are before tax; the final amount is itemized in the written quote.',
        q3: 'Does the price include hosting, domain and SSL?', a3: 'No. The price covers development and deployment in the environment you provide. If you want VJTech to manage domain, hosting and SSL, we quote them separately before starting.',
        q4: 'I do not know which service I need', a4: 'Tell us what you sell or what you want to organize. We will suggest the best option in the quote.',
        q5: 'Do you work with small businesses or personal brands?', a5: 'Yes. We build everything from one-pages and invitations to editable websites, apps and systems for operating businesses.',
        q6: 'How do payments work?', a6: '50% when you accept the quote and 50% on delivery and publication. Quotes are valid for 15 calendar days.',
        q7: 'Do you build apps for iOS and Android?', a7: 'Yes, with Ionic + Angular: one codebase, two stores.',
        q8: 'What does a business system include?', a8: 'Dashboard, roles, database, reports and training.',
        q9: 'What does the 30-day support cover?', a9: 'Fixing defects in the deliverable. Content changes or new features are quoted separately.',
        q10: 'What happens if I cancel?', a10: 'If you cancel before we start, we refund the deposit minus 15% for administrative costs. If work has started, the progress completed is invoiced per the terms.',
        q11: 'How do we get started?', a11: 'Message us with your goal. We schedule a 30-minute call and send you a fixed-scope, fixed-price quote in writing.'
      },
      case: {
        c0: { tag: 'CROSSFIT · APP', desc: 'App for a CrossFit gym: bookings, users and packages in one place.', p0: 'Booking control', p1: 'Users and memberships', p2: 'Packages' },
        c1: { tag: 'CYCLING · APP', desc: 'App for a cycling studio: seats per class, packages and user management.', p0: 'Seats per class', p1: 'Packages', p2: 'Users' },
        c2: { tag: 'BARRE · APP', desc: 'App for a barre studio: seats per class, packages and user management.', p0: 'Seats per class', p1: 'Packages', p2: 'Users' },
        c3: { tag: 'COUNSELING · BACKOFFICE', desc: 'Document system: file management, email and SMS sending, reports and role-based users.', p0: 'File management', p1: 'Email + SMS', p2: 'Reports and roles' },
        logoEmpty: 'LOGO SPACE'
      },
      form: {
        errName: 'Enter your name (at least 2 characters).',
        errEmail: 'Enter a valid email address.',
        errService: 'Choose a valid service.',
        errDescNoService: 'Tell us a bit more so we can recommend an option (at least 20 characters).',
        errDescService: 'Tell us a bit more (at least 10 characters).',
        errLabel: { fName: 'Your name', fMail: 'Your email', fService: 'Project type', fMsg: 'Describe your project' },
        sendingBtn: 'Sending…',
        sendingMsg: 'Sending request…',
        pending: 'All set, {{name}}. Your request is ready. We are finishing automatic delivery; send it on WhatsApp and we will reply within 1 business day.',
        success: 'All set, {{name}}. We received your request for "{{type}}". We will reply by email within 1 business day.',
        failure: 'We could not send it. Check your connection or continue on WhatsApp.',
        planSelected: '{{plan}} plan selected. Complete your details to quote it.'
      },
      planPrefix: {
        Landing: 'I am interested in the Landing plan from {{price:4999}}.',
        'Negocio Web': 'I am interested in the Business Web plan from {{price:12999}}: 5-section website with an edit panel.',
        'A medida': 'I am interested in a custom project: app or web system.',
        fallback: 'I am interested in the {{plan}} plan.'
      },
      wa: {
        prefillUrl: 'https://wa.me/523521007318?text=Hi%20VJTech%2C%20I%27d%20like%20a%20quote%20for%20a%20project',
        hello: 'Hi VJTech, I would like a quote for a project.',
        notProvided: 'Not provided',
        body: '{{hello}}\nName: {{name}}\nEmail: {{email}}\nWhatsApp: {{wa}}\nType: {{type}}\nDescription: {{desc}}'
      },
      priv: {
        meta: { title: 'Privacy Notice — VJTech', description: 'VJTech privacy notice: what data we collect from the quote form, how we use it and how to exercise your rights.' },
        kicker: 'PRIVACY NOTICE — MEXICAN DATA PROTECTION LAW',
        h1a: 'PRIVACY', h1b: 'NOTICE.',
        sub: 'Last updated: October 4, 2026. Read this notice before sending your data through the quote form.',
        tocLabel: 'Notice contents',
        label: 'CONTENTS — READ BY SECTION',
        toc: { t1: '1 · Controller', t2: '2 · Data we collect', t3: '3 · Purposes', t4: '4 · Transfers', t5: '5 · Your rights', t6: '6 · Cookies and measurement', t7: '7 · Security', t8: '8 · Changes to this notice' },
        s1: { h: '1 · Controller of your data', p: 'VJTech, contact email <strong>hola@vjtech.mx</strong>, is responsible for the personal data you share through this site under the Mexican Federal Law on Protection of Personal Data Held by Private Parties.', small: 'To request the controller’s address or more information about data handling, email hola@vjtech.mx.' },
        s2: { h: '2 · Data we collect', intro: 'Only what you enter in the quote form:', note: 'Automatic sending is in its final stage. Meanwhile, the form prepares your request and you can send it on WhatsApp; once the backend is active, data will travel over HTTPS to our server.', noSensitive: 'We do not collect sensitive data (health, religion, political opinions, etc.). If you include it by mistake in the description, we will delete it when detected.', li0: 'Name', li1: 'Email address', li2: 'WhatsApp (optional)', li3: 'Service you are interested in', li4: 'Project description' },
        s3: { h: '3 · How we use your data', primary: '<strong>Primary purposes</strong> (needed to assist you):', p0: 'Answer your request and send you the quote.', p1: 'Follow up on the sales conversation.', secondary: '<strong>Secondary purposes</strong> (optional): send you information about our services. You can opt out at any time by emailing <strong>hola@vjtech.mx</strong>.' },
        s4: { h: '4 · Transfers', p: 'We do not sell or transfer your data to third parties for commercial purposes. Infrastructure and measurement providers (Google Fonts and Google Analytics 4, when active) may process technical data such as IP to deliver and measure the site. We only share information with authorities when required by law.', geo: 'To display the site in the language and currency for your country or selection, we query ipapi.co with your IP; we only use the country code and keep it in session storage.' },
        s5: { h: '5 · Your data rights', p: 'You have the right to <strong>Access, Rectify, Cancel or Object</strong> to the processing of your data, and to revoke consent. To exercise these rights:', li0: 'Email <strong>hola@vjtech.mx</strong> with the subject "Data rights".', li1: 'Include your name, the data involved and a way to reply to you.', li2: 'We reply within a maximum of <strong>20 business days</strong>.' },
        s6: { h: '6 · Cookies and measurement', p: 'Google Analytics 4 remains disabled until we configure the measurement ID; when active, it honors Do Not Track. Google Fonts is loaded from Google to display the typefaces. Please also review those providers’ policies.' },
        s7: { h: '7 · Security', p: 'We protect your data with encrypted transmission (HTTPS), form validation, anti-spam controls and minimal storage: we do not keep your name, email or description in your browser beyond the necessary session.' },
        s8: { h: '8 · Changes to this notice', p: 'We will post any update here with its date. Using the form after a change implies acceptance of the current notice.' },
        ctaBack: 'Back and get a quote ↗', ctaHome: 'Go to home'
      },
      terms: {
        meta: { title: 'Terms and Conditions — VJTech', description: 'VJTech terms and conditions: service scope, quotes, payments, delivery times, intellectual property, cancellations and support.' },
        kicker: 'SERVICE TERMS AND CONDITIONS',
        h1a: 'TERMS AND', h1b: 'CONDITIONS.',
        sub: 'Last updated: October 4, 2026. When requesting a quote or hiring a service, please read these terms. Final scope will be reflected in the accepted quote.',
        tocLabel: 'Terms contents',
        label: 'CONTENTS — READ BY SECTION',
        toc: { t1: '1 · Services', t2: '2 · Quotes and payments', t3: '3 · Delivery times', t4: '4 · What we need from you', t5: '5 · Intellectual property', t6: '6 · Cancellations', t7: '7 · Support and warranty', t8: '8 · Liability', t9: '9 · Contact' },
        s1: { h: '1 · Services', p: 'VJTech provides web pages, landing pages, presentation one-pages, virtual invitations, mobile apps and custom web systems. The exact scope of each project is defined in writing in the accepted quote: what is in the quote is what we deliver.' },
        s2: { h: '2 · Quotes and payments', li0: 'Quotes are valid for <strong>15 calendar days</strong>.', li1: 'Published prices (e.g. Landing from {{price:4999}}, Business Web from {{price:12999}}) are {{taxNote}} and are starting points; they may be adjusted to final scope.', li2: 'Work starts with a <strong>50% deposit</strong>; the remaining 50% is paid on delivery and publication.', li3: 'Prices exclude domain, hosting and third-party licenses unless the quote states otherwise.' },
        s3: { h: '3 · Delivery times', p: 'Published times are estimates (e.g. landing page in 5 to 7 days, invitations in 2 to 4 days) and run from receipt of the deposit <strong>and</strong> all client materials (final copy, images, access). Each extra revision round beyond those included may extend delivery.' },
        s4: { h: '4 · What we need from you', li0: 'Provide materials on time and with usage rights (copy, photos, logos).', li1: 'Appoint one person to approve progress within <strong>3 business days</strong>.', li2: 'Do not use the deliverables for unlawful purposes or in ways that infringe third-party rights.' },
        s5: { h: '5 · Intellectual property', p: 'Once payment is settled, we assign usage rights of the final deliverable (custom design and code for your project). We keep the right to show the work in our portfolio unless agreed otherwise in writing. VJTech tools, libraries and own components remain ours.' },
        s6: { h: '6 · Cancellations', li0: 'If you cancel before we start, we refund the deposit minus <strong>15%</strong> for administrative costs.', li1: 'If you cancel after work has started, the deposit is non-refundable and completed progress is invoiced.', li2: 'If we cannot deliver what was quoted, we refund 100% of the deposit.' },
        s7: { h: '7 · Support and warranty', p: 'Every delivery includes <strong>30 days of support</strong> to fix defects at no cost. It does not cover scope changes, new content, or failures caused by third parties (hosting, domain, external plugins) or by code changes you make. After that, we offer optional monthly plans.' },
        s8: { h: '8 · Liability', p: 'Our liability is limited to the amount paid for the service. We are not responsible for indirect damages, lost profit or interruptions of third-party services (domain registrars, hosting, app stores, WhatsApp, payment gateways).' },
        s9: { h: '9 · Contact and law', p: 'For questions about these terms, email <strong>hola@vjtech.mx</strong>. These terms are governed by Mexican law; any dispute will be submitted to the competent courts of La Piedad, Michoacán.', small: 'For clarifications about these terms or their scope, email hola@vjtech.mx.' },
        ctaBack: 'Back and get a quote ↗', ctaPrivacy: 'View privacy notice'
      }
    }
  };

  var LATAM = new Set(['AR', 'BO', 'BR', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'GF', 'GP', 'GT', 'HN', 'HT', 'MX', 'MQ', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE', '419']);
  var VALID = new Set(['es', 'en']);
  var MXN_PER_USD = 18;
  var toggleBound = false;

  function safeGet(store, key) {
    try { return store.getItem(key); } catch (_) { return null; }
  }
  function safeSet(store, key, value) {
    try { store.setItem(key, value); } catch (_) {}
  }
  function regionFromLocale() {
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < langs.length; i++) {
      try {
        var region = new Intl.Locale(langs[i]).region;
        if (region) return region.toUpperCase();
      } catch (_) {}
      var parts = String(langs[i]).split('-');
      if (parts.length > 1 && /^[A-Za-z]{2}$|^419$/.test(parts[parts.length - 1])) return parts[parts.length - 1].toUpperCase();
    }
    return '';
  }
  function explicitLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (VALID.has(q)) return q;
    var stored = safeGet(localStorage, 'vjtech-lang');
    return VALID.has(stored) ? stored : null;
  }
  function initialLang() {
    var explicit = explicitLang();
    if (explicit) return explicit;
    var country = safeGet(sessionStorage, 'vjtech-country');
    if (country) return LATAM.has(country.toUpperCase()) ? 'es' : 'en';
    var region = regionFromLocale();
    return region ? (LATAM.has(region) ? 'es' : 'en') : 'es';
  }
  function lookup(lang, key) {
    var parts = String(key).split('.');
    var node = DICT[lang];
    for (var i = 0; i < parts.length; i++) {
      if (node == null) break;
      node = node[parts[i]];
    }
    return typeof node === 'string' ? node : null;
  }
  var lang = initialLang();
  var country = String(safeGet(sessionStorage, 'vjtech-country') || '').toUpperCase();

  function isUS() { return country === 'US' && lang !== 'es'; }
  function currency() { return isUS() ? 'USD' : 'MXN'; }
  function formatPrice(mxn) {
    var value = Number(mxn) || 0;
    return isUS()
      ? 'US$' + Math.round(value / MXN_PER_USD).toLocaleString('en-US')
      : '$' + value.toLocaleString(lang === 'en' ? 'en-US' : 'es-MX');
  }
  function taxNote() {
    if (lang === 'en') return 'before tax';
    return isUS() ? 'antes de impuestos' : 'antes de IVA';
  }
  function priceNote() {
    if (lang === 'en') return isUS() ? 'base prices in USD (converted from MXN) before tax' : 'base prices in MXN before tax';
    return isUS() ? 'precios base en USD (convertidos desde MXN) antes de impuestos' : 'precios base en MXN antes de IVA';
  }
  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail }));
  }

  function t(key, params) {
    var value = lookup(lang, key);
    if (value == null) value = lookup('es', key);
    if (value == null) return key;
    return value
      .replace(/\{\{price:(\d+(?:\.\d+)?)\}\}/g, function (_, n) { return formatPrice(n); })
      .replace(/\{\{PriceNote\}\}/g, function () { var s = priceNote(); return s.charAt(0).toUpperCase() + s.slice(1); })
      .replace(/\{\{priceNote\}\}/g, function () { return priceNote(); })
      .replace(/\{\{taxNote\}\}/g, function () { return taxNote(); })
      .replace(/\{\{(\w+)\}\}/g, function (_, name) {
        return params && params[name] != null ? String(params[name]) : '';
      });
  }
  function paramsOf(el) {
    try { return JSON.parse(el.getAttribute('data-i18n-params') || '{}'); } catch (_) { return {}; }
  }
  function setText(el, key, params) {
    if (!el) return;
    el.textContent = t(key, params);
    el.setAttribute('data-i18n', key);
    if (params && Object.keys(params).length) el.setAttribute('data-i18n-params', JSON.stringify(params));
    else el.removeAttribute('data-i18n-params');
  }
  function setHTML(el, key, params) {
    if (!el) return;
    el.innerHTML = t(key, params);
    el.setAttribute('data-i18n-html', key);
    if (params && Object.keys(params).length) el.setAttribute('data-i18n-params', JSON.stringify(params));
    else el.removeAttribute('data-i18n-params');
  }
  function langURL(next) {
    var u = new URL(location.href);
    u.searchParams.set('lang', next);
    return u.href;
  }
  function bindToggle() {
    if (toggleBound) return;
    var toggles = document.querySelectorAll('[data-lang-toggle]');
    if (!toggles.length) return;
    toggleBound = true;
    toggles.forEach(function (toggle) {
      toggle.addEventListener('click', function (e) {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        setLang(lang === 'en' ? 'es' : 'en', true);
      });
    });
  }
  function apply(root) {
    var scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach(function (el) { setText(el, el.getAttribute('data-i18n'), paramsOf(el)); });
    scope.querySelectorAll('[data-i18n-html]').forEach(function (el) { setHTML(el, el.getAttribute('data-i18n-html'), paramsOf(el)); });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-placeholder')); });
    scope.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label'))); });
    scope.querySelectorAll('[data-i18n-content]').forEach(function (el) { el.setAttribute('content', t(el.getAttribute('data-i18n-content'))); });
    scope.querySelectorAll('[data-i18n-href]').forEach(function (el) { el.setAttribute('href', t(el.getAttribute('data-i18n-href'))); });
    document.documentElement.lang = lang === 'en' ? 'en' : 'es-MX';
    var og = document.querySelector('meta[property="og:locale"]');
    if (og) og.setAttribute('content', lang === 'en' ? 'en_US' : 'es_MX');
    scope.querySelectorAll('[data-lang-toggle]').forEach(function (el) { el.setAttribute('href', langURL(lang === 'en' ? 'es' : 'en')); });
  }
  function setLang(next, persist) {
    if (!VALID.has(next)) return;
    var previousCurrency = currency();
    lang = next;
    if (persist) safeSet(localStorage, 'vjtech-lang', next);
    apply(document);
    emit('vjtech:langchange', { lang: lang });
    if (currency() !== previousCurrency) emit('vjtech:currencychange', { country: country, currency: currency() });
  }
  function detectCountry() {
    var cached = safeGet(sessionStorage, 'vjtech-country');
    if (cached) return Promise.resolve(cached.toUpperCase());
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 2500);
    return fetch('https://ipapi.co/json/', { signal: ctrl.signal, cache: 'no-store' })
      .then(function (res) { if (!res.ok) throw new Error('geo'); return res.json(); })
      .then(function (data) {
        var code = String((data && data.country_code) || '').toUpperCase();
        if (!/^[A-Z]{2}$/.test(code)) throw new Error('geo');
        safeSet(sessionStorage, 'vjtech-country', code);
        return code;
      })
      .catch(function () { return regionFromLocale(); })
      .then(function (code) { clearTimeout(timer); return String(code || '').toUpperCase(); });
  }
  function init() {
    apply(document);
    bindToggle();
    var explicit = !!explicitLang();
    detectCountry().then(function (code) {
      if (!code) return;
      var previousCurrency = currency();
      country = code;
      var detected = LATAM.has(country) ? 'es' : 'en';
      var langChanged = !explicit && detected !== lang;
      var currencyChanged = currency() !== previousCurrency;
      if (langChanged) lang = detected;
      if (langChanged || currencyChanged) {
        apply(document);
        if (langChanged) emit('vjtech:langchange', { lang: lang });
        if (currencyChanged) emit('vjtech:currencychange', { country: country, currency: currency() });
      }
    });
  }

  window.VJTECH_I18N = {
    t: t,
    set: setText,
    setHTML: setHTML,
    apply: apply,
    setLang: setLang,
    formatPrice: formatPrice,
    MXN_PER_USD: MXN_PER_USD,
    get lang() { return lang; },
    get country() { return country; },
    get currency() { return currency(); },
    LATAM: LATAM
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
