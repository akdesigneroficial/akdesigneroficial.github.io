/* Dibuja el sitio a partir de contenido.js. Para cambiar textos o proyectos
   edita contenido.js; aquí solo vive el comportamiento. */
{
const C = window.CONTENIDO, borrador = C.ajustes.mostrarPendientes, P = C.persona;
const $ = s => document.querySelector(s);
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const pend = etiqueta => borrador ? `<span class="pend">${esc(etiqueta)}</span>` : '';
const val = (v, etiqueta) => v ? esc(v) : pend(etiqueta);
const p = (html, clase = '') => html ? `<p${clase && ` class="${clase}"`}>${html}</p>` : '';
const credito = (rol, dato, clase = '') => dato ? `<div class="credito ${clase}"><div class="rol">${rol}</div><div class="dato">${dato}</div></div>` : '';
const cabeza = (titulo, texto = '') => `<div class="credito cabeza"><div class="rol"></div><div class="dato"><h2>${titulo}</h2>${p(esc(texto))}</div></div>`;
const razon = f => { const [a, b] = String(f || '16:9').split(':').map(Number); return a > 0 && b > 0 ? a / b : 16 / 9; };
const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const poner = (id, html) => { const e = $(id); e.innerHTML = html; e.hidden = !html; };
const enlaceSeguro = u => /^(https?:|mailto:)/i.test(u) ? esc(u) : '#';

/* Todas las piezas que se pueden abrir en el visor */
const piezas = [], usados = new Set();
const registrar = (x, grupo) => {
  const base = slug(x.titulo || '') || grupo; let id = base, n = 2;
  while (usados.has(id)) id = `${base}-${n++}`;
  usados.add(id);
  const pieza = { ...x, id, grupo, r: razon(x.formatoPortada || x.formato), rv: razon(x.formato) };
  piezas.push(pieza); return pieza;
};
const reel = C.reel.video ? registrar(C.reel, 'reel') : null;
const videos = C.audiovisual.map(x => registrar(x, 'audiovisual'));
const disenos = C.diseno.filter(x => x.imagen).map(x => registrar(x, 'diseno'));

const cuadro = x => {
  const img = x.portada || x.imagen;
  return `<span class="cuadro">${img ? `<img src="${esc(img)}" alt="" loading="lazy" decoding="async">` : ''}${x.video ? '<span class="play"></span>' : ''}</span>`;
};
const ficha = x => `<button class="ficha" style="--r:${x.r}" data-ver="${x.id}">${cuadro(x)}<span class="pie"><b>${val(x.titulo, 'Título')}</b><span>${[x.categoria || x.tipo, x.laminas?.length > 1 && `${x.laminas.length} piezas`, x.anio].filter(Boolean).map(esc).join(', ')}</span></span></button>`;
const espacio = ([formato, texto, destacado]) => ({ r: razon(formato), destacado, vacio: texto });
const fichaVacia = x => `<div class="ficha" style="--r:${x.r}"><div class="cuadro vacio">${x.vacio}</div></div>`;

/* Agrupa en filas parejas cuya suma de proporciones llena el ancho */
const filas = lista => {
  const w = innerWidth, meta = w > 1000 ? 2.9 : w > 600 ? 2.2 : 1.1, salida = [];
  let tramo = [];
  const cerrar = () => {
    if (!tramo.length) return;
    const total = tramo.reduce((s, x) => s + x.r, 0), objetivo = total / Math.max(1, Math.round(total / meta));
    let fila = [], suma = 0;
    const soltar = () => { if (fila.length) salida.push([fila, suma]); fila = []; suma = 0; };
    for (const x of tramo) { fila.push(x); suma += x.r; if (suma >= objetivo - .05) soltar(); }
    soltar(); tramo = [];
  };
  let sola = null; // en celular: lo horizontal va solo y lo vertical en pares
  for (const x of lista) {
    if (w <= 600) {
      if (x.r > 1.05) salida.push([[x], x.r]);
      else if (sola) { sola[0].push(x); sola[1] += x.r; sola = null; }
      else salida.push(sola = [[x], x.r]);
    } else if (x.destacado && x.r > 1.2) { cerrar(); salida.push([[x], meta]); } else tramo.push(x);
  }
  cerrar();
  const minimo = meta * .77;
  return salida.map(([f, s]) => `<div class="fila">${f.map(x => x.vacio ? fichaVacia(x) : ficha(x)).join('')}${s < minimo - .05 ? `<div class="relleno" style="--r:${minimo - s}"></div>` : ''}</div>`).join('');
};

/* Inicio */
const nombre = P.nombre ? esc(P.nombre) : borrador ? '<span class="pend">Nombre Apellido</span>' : '';
$('#marca').innerHTML = nombre || 'Portafolio';
const largo = P.nombre || 'Nombre Apellido', palabra = Math.max(...largo.split(/\s+/).map(w => w.length));
poner('#inicio', `<h1 style="--vw:${largo.length > 16 ? 7.8 : 10.4}vw;--vw-movil:${Math.min(16.5, 140 / palabra).toFixed(1)}vw">${nombre || esc(P.especialidad)}</h1>
  ${credito(val(P.especialidad, 'Profesión o especialidad'), `
    ${p(val(P.frase, 'Frase de enfoque'), 'frase')}${p(val(P.descripcion, 'Breve descripción'), 'descripcion')}
    <div class="botones"><a class="boton lleno" href="#audiovisual">Ver proyectos</a>
    ${P.cv ? `<a class="boton" href="${esc(P.cv)}" download>Descargar CV</a>` : borrador || C.experiencia.length ? '<a class="boton" href="#experiencia">Consultar CV</a>' : ''}</div>`)}
  ${reel ? `<div class="reel"><button class="cuadro" data-ver="${reel.id}" aria-label="Reproducir ${esc(reel.titulo)}">${reel.portada ? `<img src="${esc(reel.portada)}" alt="" fetchpriority="high">` : ''}<span class="play"></span></button></div>`
    : borrador ? '<div class="reel"><div class="cuadro vacio">Reel principal<br>Pendiente de video</div></div>' : ''}`);

/* Audiovisual */
const hueco = 'Proyecto audiovisual<br>Pendiente de video';
const huecosVideo = [['16:9', hueco, true], ['16:9', hueco], ['16:9', hueco], ['16:9', hueco], ['9:16', 'Video vertical<br>Pendiente'], ['9:16', 'Video vertical<br>Pendiente']].map(espacio);
const filtro = { audiovisual: '', diseno: '' }, clase = x => x.categoria || x.tipo;
const filtros = (lista, grupo) => {
  const c = [...new Set(lista.map(clase).filter(Boolean))];
  return c.length > 1 ? `<div class="filtros" role="group" aria-label="Filtrar por categoría">${['', ...c].map(n => `<button data-grupo="${grupo}" data-filtro="${esc(n)}" aria-pressed="${!n}">${esc(n || 'Todos')}</button>`).join('')}</div>` : '';
};
const visibles = lista => lista.filter(x => !filtro[x.grupo] || clase(x) === filtro[x.grupo]);
if (videos.length || borrador) $('#audiovisual').innerHTML = cabeza('Audiovisual') + filtros(videos, 'audiovisual') +
  '<div class="galeria" id="galeria-video"></div>';
else $('#audiovisual').hidden = true;

/* Diseño: con imagen va a la galería, sin imagen a la lista */
const huecosDiseno = ['4:5', '1:1', '4:5'].map(f => espacio([f, 'Pieza de diseño<br>Pendiente']));
const disenoTexto = C.diseno.filter(x => !x.imagen).map(x => credito(esc(x.tipo), `<h3>${val(x.titulo, 'Título')}</h3>${p(esc(x.descripcion), 'empresa')}`)).join('');
if (C.diseno.length || borrador) $('#diseno').innerHTML = cabeza('Diseño gráfico') + filtros(disenos, 'diseno') +
  (disenos.length || borrador ? '<div class="galeria" id="galeria-diseno"></div>' : '') + (disenoTexto ? `<div class="lista">${disenoTexto}</div>` : '');
else $('#diseno').hidden = true;

const galerias = () => {
  const v = $('#galeria-video'), d = $('#galeria-diseno');
  if (v) v.innerHTML = filas(videos.length ? visibles(videos) : huecosVideo);
  if (d) d.innerHTML = filas(disenos.length ? visibles(disenos) : huecosDiseno);
};
galerias();

/* Marketing */
const conModelo = lista => lista.length ? lista : borrador ? [{}] : [];
const lista = (filasHtml, clase = '') => filasHtml ? `<div class="lista ${clase}">${filasHtml}</div>` : '';
const seccion = (id, titulo, cuerpo) => poner(id, cuerpo && cabeza(titulo) + cuerpo);
const parrafo = (titulo, v, etiqueta) => { const t = val(v, etiqueta); return t ? p(titulo, 'sub') + p(t) : ''; };
seccion('#marketing', 'Marketing digital', lista(conModelo(C.marketing).map(m => credito(val(m.periodo, 'Periodo'),
  `<h3>${val(m.titulo, 'Campaña o proyecto')}</h3>${p(val(m.descripcion, 'Objetivo y contexto de la campaña'))}
   ${parrafo('Mi participación', m.participacion, 'Estrategia, contenido, planificación o gestión')}
   ${parrafo('Resultados', m.resultados, 'Solo cifras comprobables')}`)).join('')));

/* Perfil */
const S = C.sobreMi;
const foto = P.foto ? `<div class="retrato"><img src="${esc(P.foto)}" alt="Retrato de ${esc(P.nombre)}" loading="lazy"></div>` : borrador ? '<div class="retrato"><div class="cuadro vacio">Retrato<br>Pendiente</div></div>' : '';
seccion('#perfil', 'Sobre mí', lista(
  credito('', foto) +
  credito('Perfil', p(val(S.descripcion, 'Descripción personal y profesional'), 'corrida')) +
  credito('Enfoque', p(val(S.enfoque, 'Experiencia y forma de trabajo'), 'corrida')) +
  credito('Especialización', p(S.especialidades.length ? S.especialidades.map(esc).join('<br>') : pend('Áreas de especialización'), 'corrida')) +
  credito('Intereses', p(val(S.intereses, 'Intereses profesionales'), 'corrida')) +
  credito('Ubicación', p(val(P.ubicacion, 'Ciudad y disponibilidad'), 'corrida')), 'libre'));

/* Experiencia */
const puntos = (titulo, xs, etiqueta) => { const v = (xs || []).filter(Boolean); return v.length ? p(titulo, 'sub') + `<ul>${v.length ? v.map(x => `<li>${esc(x)}</li>`).join('') : `<li>${pend(etiqueta)}</li>`}</ul>` : ''; };
seccion('#experiencia', 'Experiencia', lista(conModelo(C.experiencia).map(e => credito(val(e.periodo, 'Periodo'),
  `<h3>${val(e.puesto, 'Puesto')}</h3>${p(val(e.empresa, 'Empresa o institución'), 'empresa')}
   ${puntos('Responsabilidades', e.responsabilidades, 'Responsabilidades del puesto')}${puntos('Logros y proyectos', e.logros, 'Logros o proyectos principales')}`)).join('') +
  credito('CV completo', P.cv ? `<a class="boton" href="${esc(P.cv)}" download>Descargar PDF</a>` : pend('Archivo PDF del CV'))));

/* Habilidades y formación */
seccion('#habilidades', 'Habilidades', lista(C.habilidades.map(h => credito(esc(h.grupo), p(h.lista.length ? h.lista.map(esc).join(h.lista.some(x => x.includes(',')) ? '<br>' : ', ') : pend('Por completar'), 'corrida'))).join('')));
const estudio = (e, t) => credito(val(e.periodo, 'Periodo'), `<h3>${val(e.titulo, t)}</h3>${p(val(e.institucion, 'Institución'), 'empresa')}${p(esc(e.detalle), 'empresa')}`);
seccion('#formacion', 'Formación', lista(conModelo(C.estudios).map(e => estudio(e, 'Carrera o estudios')).join('') + conModelo(C.cursos).map(e => estudio(e, 'Curso o certificación')).join('')));

/* Contacto */
const K = C.contacto;
const redes = [...(K.linkedin ? [{ nombre: 'LinkedIn', enlace: K.linkedin }] : []), ...K.redes];
poner('#contacto', `${cabeza('Contacto')}<div class="credito"><div class="rol"></div><div class="dato" style="max-width:none">
  ${K.correo ? `<a class="grande" href="mailto:${esc(K.correo)}">${esc(K.correo)}</a>` : borrador ? '<span class="grande pend">Correo electrónico</span>' : ''}
  <div class="enlaces">${redes.map(r => `<a href="${enlaceSeguro(r.enlace)}" target="_blank" rel="noopener">${esc(r.nombre)}</a>`).join('')}${K.linkedin ? '' : pend('LinkedIn')}${K.redes.length ? '' : pend('Otras redes profesionales')}</div>
  ${K.correo ? `<div class="botones"><a class="boton lleno" href="mailto:${esc(K.correo)}">Escribirme</a></div>` : ''}
  <p class="firma">© ${new Date().getFullYear()} ${nombre}</p></div></div>`);

/* SEO a partir del contenido */
if (P.nombre) {
  document.title = `${P.nombre}, ${P.especialidad.toLowerCase()}`;
  $('meta[name=description]').content = P.descripcion;
  const ld = document.createElement('script'); ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: P.nombre, jobTitle: P.especialidad, description: P.descripcion, sameAs: redes.map(r => r.enlace) });
  document.head.append(ld);
}
if (borrador) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.append(m); }

/* Visor de proyectos: el video se carga solo al abrirlo */
const visor = $('#visor');
const incrustado = u => {
  const y = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/), v = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  return y ? `https://www.youtube-nocookie.com/embed/${y[1]}?autoplay=1&rel=0` : v ? `https://player.vimeo.com/video/${v[1]}?autoplay=1&dnt=1${v[2] ? `&h=${v[2]}` : ''}` : '';
};
const lamina = (u, x, i, n) => /\.mp4$/i.test(u) ? `<video src="${esc(u)}" aria-label="${esc(x.titulo)}, ${i + 1} de ${n}" autoplay muted loop playsinline></video>` : `<img src="${esc(u)}" alt="${esc(x.titulo)}, ${i + 1} de ${n}">`;
const medio = x => {
  if (x.laminas?.length > 1) return x.laminas.map((u, i, l) => lamina(u, x, i, l.length)).join('');
  if (!x.video) return `<img src="${esc(x.imagen || x.portada)}" alt="${esc(x.titulo)}">`;
  const e = incrustado(x.video);
  return e ? `<iframe src="${esc(e)}" title="${esc(x.titulo)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
    : `<video src="${esc(x.video)}" ${x.portada ? `poster="${esc(x.portada)}"` : ''} controls autoplay ${x.bucle ? 'loop' : ''} playsinline preload="metadata"></video>`;
};
const vecinos = x => { const g = piezas.filter(y => y.grupo === x.grupo), v = visibles(g); return v.includes(x) ? v : g; };
const mostrar = x => {
  const g = vecinos(x), i = g.indexOf(x), otro = d => g[(i + d + g.length) % g.length].id;
  visor.innerHTML = `<div class="visor-barra"><div>${g.length > 1 && i >= 0 ? `<button data-ir="${otro(-1)}">Anterior</button><button data-ir="${otro(1)}">Siguiente</button>` : ''}</div><button data-cerrar>Cerrar</button></div>
    <div class="escena${x.laminas?.length > 1 ? ' tira" tabindex="0" role="group" aria-label="Piezas de la serie, desliza para verlas' : ''}" style="--r:${x.rv}">${medio(x)}</div>
    <div class="visor-info"><div class="credito"><div class="rol">${esc(x.anio)}</div><div class="dato"><h2 id="visor-titulo">${val(x.titulo, 'Título')}</h2>${p(esc(x.descripcion))}</div></div>
    ${credito('Tipo de proyecto', esc(x.categoria || x.tipo))}${credito('Cliente', esc(x.cliente))}${credito('Mi participación', esc(x.participacion))}</div>`;
  const v = visor.querySelector('.escena:not(.tira) video');
  if (v) v.onerror = () => { v.outerHTML = '<div class="fallo">No se pudo cargar el video. Revisa tu conexión e inténtalo de nuevo.</div>'; };
  if (!visor.open) { visor.showModal(); document.documentElement.style.overflow = 'hidden'; }
  visor.scrollTop = 0;
};
const limpiar = () => { visor.innerHTML = ''; document.documentElement.style.overflow = ''; };
const buscar = () => { const m = location.hash.match(/^#ver\/(.+)/); return m && piezas.find(x => x.id === m[1]); };
const sincronizar = () => { const x = buscar(); if (x) mostrar(x); else if (visor.open) { visor.close(); limpiar(); } };
const cerrar = () => {
  if (history.state?.visor) return history.back();
  history.replaceState(null, '', location.pathname + location.search); sincronizar();
};
visor.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });
visor.addEventListener('close', () => {
  if (visor.open) return; // ya se abrió otro proyecto
  limpiar();
  if (buscar()) history.replaceState(null, '', location.pathname + location.search);
});
addEventListener('popstate', sincronizar);

/* Menú y clics */
const menu = $('#menu'), botonMenu = $('#menu-boton');
const alternarMenu = abrir => { menu.classList.toggle('abierto', abrir); botonMenu.setAttribute('aria-expanded', abrir); botonMenu.textContent = abrir ? 'Cerrar' : 'Menú'; };
botonMenu.onclick = () => alternarMenu(!menu.classList.contains('abierto'));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { alternarMenu(false); botonMenu.focus(); } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ver],[data-ir],[data-cerrar],[data-filtro],#menu a,#marca');
  if (!b) return;
  if (b.dataset.ver) { history.pushState({ visor: true }, '', `#ver/${b.dataset.ver}`); sincronizar(); }
  else if (b.dataset.ir) { const d = b.textContent; history.replaceState(history.state, '', `#ver/${b.dataset.ir}`); sincronizar(); [...visor.querySelectorAll('[data-ir]')].find(x => x.textContent === d)?.focus(); }
  else if ('cerrar' in b.dataset) cerrar();
  else if ('filtro' in b.dataset) {
    filtro[b.dataset.grupo] = b.dataset.filtro;
    b.parentElement.querySelectorAll('[data-filtro]').forEach(x => x.setAttribute('aria-pressed', x === b));
    galerias();
  } else alternarMenu(false);
});

/* Adelanto mudo al pasar el cursor (solo equipos con mouse) */
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  const g = $('#galeria-video');
  const quitar = f => f.querySelector('.cuadro video')?.remove();
  g?.addEventListener('mouseover', e => {
    const f = e.target.closest('.ficha[data-ver]');
    if (!f || f.contains(e.relatedTarget)) return;
    const x = piezas.find(y => y.id === f.dataset.ver);
    if (!x.adelanto) return;
    const v = Object.assign(document.createElement('video'), { src: x.adelanto, muted: true, loop: true, playsInline: true });
    v.onplaying = () => v.classList.add('activo');
    f.querySelector('.cuadro>img')?.after(v); v.play().catch(() => v.remove());
  });
  g?.addEventListener('mouseout', e => { const f = e.target.closest('.ficha[data-ver]'); if (f && !f.contains(e.relatedTarget)) quitar(f); });
}

/* Sección actual en el menú */
const seccionMenu = { experiencia: 'perfil', habilidades: 'perfil', formacion: 'perfil' };
const vista = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const id = seccionMenu[e.target.id] || e.target.id;
  menu.querySelectorAll('a').forEach(a => a.hash === `#${id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}), { rootMargin: '-45% 0px -50%' });
document.querySelectorAll('main>section,footer').forEach(s => vista.observe(s));
menu.querySelectorAll('a').forEach(a => { a.hidden = $(a.hash).hidden; });

/* Barra transparente sobre la luz de la portada, sólida al bajar */
const barra = $('.barra'), tonoBarra = () => barra.classList.toggle('arriba', scrollY < 24);
addEventListener('scroll', tonoBarra, { passive: true }); tonoBarra();

let ancho = innerWidth;
addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; galerias(); } });
sincronizar();
if (location.hash && !buscar()) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
