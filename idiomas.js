// Textos en inglés. A la izquierda va el texto en español tal como está en index.html:
// si cambiás uno en el HTML, cambialo también acá.
const ingles = {
  // Título y descripción de la página
  'Simón Esconjaureguy, desarrollador web': 'Simón Esconjaureguy, web developer',
  'Portfolio de Simón Esconjaureguy, desarrollador web de Olavarría, Buenos Aires. Trabaja con React, NestJS y PostgreSQL.':
    'Portfolio of Simón Esconjaureguy, a web developer from Olavarría, Argentina. Works with React, NestJS and PostgreSQL.',

  // Inicio
  'Hola, soy Simón.': "Hi, I'm Simón.",
  'Desarrollador Web.': 'Web Developer.',
  'Contactame': 'Contact me',
  'Retrato de Simón Esconjaureguy': 'Portrait of Simón Esconjaureguy',

  // Sobre mí
  'Sobre mí': 'About me',
  'Tengo experiencia trabajando en grupo en el proyecto GEMA, un sistema de gestión de equipos médicos para un hospital de Olavarría. Mi rol principal fue el de frontend designer / developer.':
    'I have experience working in a team on GEMA, a medical equipment management system for a hospital in Olavarría. My main role was frontend designer / developer.',
  'Actualmente desarrollo DLS Hub, un sistema para administrar un proveedor de internet.':
    "I'm currently building DLS Hub, a system for running an internet provider.",
  'Analista de Sistemas. Principalmente me gusta diseñar, soy creativo y siempre busco la forma más eficiente de solucionar un problema.':
    "Systems Analyst. Above all, I like designing, I'm creative and I always look for the most efficient way to solve a problem.",
  'Trayectoria': 'Background',
  'Desarrollo frontend': 'Frontend development',
  'Sistema GEMA': 'GEMA system',
  'Analista de Sistemas': 'Systems Analysis',
  'ISFT N° 130': 'ISFT No. 130',

  // Portfolio
  'Mis proyectos': 'My projects',
  'En proceso': 'In progress',
  'Finalizado': 'Finished',
  'Proyecto individual': 'Solo project',
  'Proyecto en grupo, rol frontend': 'Group project, frontend role',
  'Sistema para administrar un proveedor de internet: clientes, planes, facturación, cobros y caja. Corta y reconecta el servicio en los routers MikroTik, y reúne los reclamos y los chats de WhatsApp.':
    'System for running an internet provider: customers, plans, billing, payments and cash register. It cuts off and restores service on MikroTik routers, and brings together support tickets and WhatsApp chats.',
  'Sitio web de la empresa, con los planes, la cobertura y las preguntas frecuentes. El contenido se edita desde un panel de administración.':
    "The company's website, with plans, coverage and frequently asked questions. The content is edited from an admin panel.",
  'Ver sitio web': 'Visit website',
  'Sistema para gestionar equipos médicos, repuestos, órdenes de trabajo y usuarios. Lo hicimos en grupo en las prácticas de la carrera.':
    'System for managing medical equipment, spare parts, work orders and users. We built it as a group during our degree internship.',

  // Capturas
  'Dashboard': 'Dashboard',
  'Clientes': 'Customers',
  'Ficha de cliente': 'Customer details',
  'Portada': 'Home page',
  'Panel de administración': 'Admin panel',
  'Equipos': 'Equipment',
  'Ficha de equipo': 'Equipment details',
  'Dashboard de DLS Hub con clientes activos, deuda vencida y un gráfico de lo generado y lo cobrado por mes':
    'DLS Hub dashboard with active customers, overdue debt and a chart of billed and collected amounts per month',
  'Listado de clientes de DLS Hub con plan, estado, router y deuda': 'DLS Hub customer list with plan, status, router and debt',
  'Ficha de un cliente de DLS Hub con sus pagos por período': 'DLS Hub customer page with payments by period',
  'Panel de administración de DLS Internet con un plan abierto para editar sus megas, precio y beneficios': 'DLS Internet admin panel with a plan open to edit its speed, price and features',
  'Portada del sitio de DLS Internet, fibra óptica en Olavarría y la zona': 'Home page of the DLS Internet website, fiber internet in the Olavarría area',
  'Listado de equipos médicos de GEMA con un menú de acciones, un calendario y el valor del parque':
    'GEMA medical equipment list with an actions menu, a calendar and the total equipment value',
  'Formulario de un equipo en GEMA con tipo, marca, modelo, estado y manuales': 'GEMA equipment form with type, brand, model, status and manuals',
  'Capturas de DLS Hub': 'DLS Hub screenshots',
  'Capturas de DLS Internet': 'DLS Internet screenshots',
  'Capturas de GEMA': 'GEMA screenshots',
  'Ampliar captura de DLS Hub': 'Enlarge DLS Hub screenshot',
  'Ampliar captura de DLS Internet': 'Enlarge DLS Internet screenshot',
  'Ampliar captura de GEMA': 'Enlarge GEMA screenshot',
  'Captura ampliada': 'Enlarged screenshot',
  'Captura anterior': 'Previous screenshot',
  'Captura siguiente': 'Next screenshot',
  'Cerrar': 'Close',

  // Herramientas y contacto
  'Herramientas': 'Tools',
  'Bases de datos': 'Databases',
  'Despliegue': 'Deployment',
  'Contacto': 'Contact',
  'Me podés escribir a:': 'You can write to me at:',

  // Barra
  'Saltar al contenido': 'Skip to content',
  'Secciones y enlaces': 'Sections and links',
  'Idioma': 'Language',
};

let idioma = 'es';
const traducir = (texto) => (idioma === 'en' && ingles[texto]) || texto;

// Se guarda cada texto en español con la forma de volver a escribirlo
const textos = [];
{
  const limpiar = (t) => t.replace(/\s+/g, ' ').trim();
  const recorrido = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (recorrido.nextNode()) {
    const nodo = recorrido.currentNode;
    const original = nodo.data;
    const clave = limpiar(original);
    if (!(clave in ingles)) continue;
    const [antes] = original.match(/^\s*/);
    const [despues] = original.match(/\s*$/);
    textos.push(() => { nodo.data = idioma === 'es' ? original : antes + traducir(clave) + despues; });
  }
  for (const elemento of document.querySelectorAll('*')) {
    for (const atributo of ['alt', 'aria-label', 'content', 'data-nombre', 'data-titulo']) {
      const original = elemento.getAttribute(atributo);
      if (original in ingles) textos.push(() => elemento.setAttribute(atributo, traducir(original)));
    }
  }
}

const botonesIdioma = document.querySelectorAll('[data-idioma]');

function cambiarIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = idioma === 'en' ? 'en' : 'es-AR';
  for (const escribir of textos) escribir();
  for (const boton of botonesIdioma) boton.setAttribute('aria-pressed', boton.dataset.idioma === idioma);
}

for (const boton of botonesIdioma) {
  boton.addEventListener('click', () => {
    cambiarIdioma(boton.dataset.idioma);
    try { localStorage.setItem('idioma', idioma); } catch {}
  });
}

document.querySelector('.idiomas').hidden = false;
try { if (localStorage.getItem('idioma') === 'en') cambiarIdioma('en'); } catch {}
