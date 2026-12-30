{
/* ===== DATOS PARA EDITAR ===== */
const WHATSAPP = '5491161767296';
// Horario en minutos: 9 a 13 y 16 a 20, de lunes (1) a sábado (6)
const TURNOS = [[540, 780], [960, 1200]];
const PRODUCTOS = [
  {id:'alimento', nombre:'Alimento', pide:'alimento balanceado', texto:'Balanceado para perros y gatos, y también para peces. Decinos la marca que usa.',
   svg:'<path d="M50 38h100l12 148H38Z" fill="#df6d17"/><path d="M44 14h112v26H44Z" fill="#d8121b"/><path class="s" d="M84 128c0-14 26-20 34-6 8 14 16 14 14 26-3 12-16 5-26 7s-23 7-26-4c-2-10 4-12 4-23Z" fill="#fff"/><g class="s" fill="#fff"><ellipse cx="75" cy="104" rx="8" ry="12"/><ellipse cx="94" cy="92" rx="8" ry="12"/><ellipse cx="114" cy="92" rx="8" ry="12"/><ellipse cx="131" cy="106" rx="8" ry="12"/></g>'},
  {id:'piedras', nombre:'Piedras y bandejas', pide:'piedras sanitarias', texto:'Piedras sanitarias para gatos y bandejas con césped para perros.',
   svg:'<path d="M60 30h84l8 104H52Z" fill="#45ad35"/><path d="M60 30c10-20 74-20 84 0Z" fill="#f4ee1f"/><circle cx="102" cy="78" r="22" fill="#fff"/><path d="m90 66 5 8m19-8-5 8M94 84c4 6 12 6 16 0" fill="none" stroke-width="4"/><path d="M14 132h172l-14 54H28Z" fill="#5fb6e8"/><path d="M26 134c20-16 34-2 50-10s40 8 58-2 26 8 40 12Z" fill="#d9d2c4"/>'},
  {id:'accesorios', nombre:'Cuchas y accesorios', pide:'cuchas o accesorios', texto:'Cuchas, transportadoras, collares y juguetes.',
   svg:'<path d="M18 186V96c0-62 124-62 124 0v90Z" fill="#2f7fd0"/><path d="M50 58v128m62-128v128" fill="none" stroke-width="4"/><path d="M44 186v-62c0-36 72-36 72 0v62Z" fill="#000"/><path class="s" d="M52 186v-58c0-24 56-24 56 0v58Z" fill="#14305c"/><circle cx="160" cy="156" r="30" fill="#d8121b"/><path d="M139 136c16 8 22 26 18 48m24-42c-14 4-20 20-16 40" fill="none" stroke="#fff" stroke-width="5"/><circle cx="160" cy="156" r="30" fill="none"/>'},
  {id:'snacks', nombre:'Snacks', pide:'snacks', texto:'Premios para entrenar, malcriar un poco o entretener un rato.',
   svg:'<path d="M42 54h116v120c0 16-116 16-116 0Z" fill="#e6f4fb"/><path d="M34 26h132v30H34Z" fill="#df6d17"/><g fill="#c57a2c" stroke-width="5"><path d="M58 152c-10-10 2-22 10-16l34 6c4-10 20-6 16 6 6 10-8 20-16 10l-30-4c-4 8-14 6-14-2Z"/><path d="M92 112c-8-12 6-22 12-14l26-14c0-12 18-12 18 2 10 6 0 22-10 16l-28 16c0 8-16 6-18-6Z"/><path d="M52 108c-4-12 12-18 16-8l18 4c6-8 18 2 12 10 2 10-12 14-16 6l-16-4c-6 4-14 0-14-8Z"/></g>'},
  {id:'higiene', nombre:'Higiene', pide:'productos de higiene', texto:'Shampoo, cepillos y lo necesario para el baño en casa.',
   svg:'<path d="M40 72c0-20 76-20 76 0v114H40Z" fill="#5fb6e8"/><path d="M62 30h32v28H62Z" fill="#fff"/><path d="M58 16h54v16H58Z" fill="#2340a0"/><path d="M50 98h56v50H50Z" fill="#fff"/><path class="s" d="M78 106c12 14 14 20 14 24a14 14 0 0 1-28 0c0-4 2-10 14-24Z" fill="#2340a0"/><path d="M138 100h28v86h-28Z" fill="#f4ee1f"/><path d="M130 40h44v62h-44Z" fill="#df6d17"/><path d="M140 40V24m12 16V24m12 16V24"/>'},
  {id:'limpieza', nombre:'Limpieza para la casa', pide:'artículos de limpieza', texto:'Artículos de limpieza que llegan en el mismo envío.',
   svg:'<path d="M160 10 142 112" stroke-width="15"/><path d="M160 10 142 112" stroke="#c57a2c" stroke-width="5"/><path d="M116 108l54 10 10 68-84-12Z" fill="#f4ee1f"/><path d="m122 176 6-44m18 48 2-44m18 46-4-40" stroke-width="4"/><path d="M34 98c0-54 80-54 80 0" fill="none"/><path d="M22 98h104l-14 88H36Z" fill="#d8121b"/><path d="M24 98c8-24 26-16 34-22s24 0 30 6 30-2 36 16Z" fill="#fff"/><circle cx="54" cy="46" r="9" fill="#e6f4fb" stroke-width="4"/><circle cx="82" cy="24" r="12" fill="#e6f4fb" stroke-width="4"/>'}
];
const DETALLES = {perro:['chico','mediano','grande','cachorro'], gato:['adulto','castrado','cachorro']};

/* ===== FUNCIONAMIENTO ===== */
const $ = id => document.getElementById(id);
const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const pedido = new Set(['alimento']);
const tipo = () => document.querySelector('[name=tipo]:checked').value;
const lista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];

$('chips').innerHTML = PRODUCTOS.map(p => `<label><input type="checkbox" id="c-${p.id}" value="${p.id}"><span>${p.nombre}</span></label>`).join('');
$('estantes').innerHTML = PRODUCTOS.map(p => `<article class="prod" id="p-${p.id}"><svg viewBox="0 0 200 190" aria-hidden="true">${p.svg}</svg><div><h3>${p.nombre}</h3><p>${p.texto}</p><button type="button" data-id="${p.id}"></button></div></article>`).join('');

const cargarDetalle = () => {
  const t = tipo(), d = DETALLES[t];
  $('detalle').hidden = !d; $('cual').hidden = !!d;
  $('l-detalle').textContent = t === 'perro' ? 'Tamaño' : d ? 'Etapa' : '¿Qué animal es?';
  $('l-detalle').htmlFor = d ? 'detalle' : 'cual';
  if (d) $('detalle').innerHTML = d.map(x => `<option value="${x}"${x === 'grande' || x === 'adulto' ? ' selected' : ''}>${x[0].toUpperCase() + x.slice(1)}</option>`).join('');
};

const mensaje = () => {
  const t = tipo(), n = $('nombre').value.trim(), z = $('zona').value.trim(), d = $('detalle').value, otro = $('cual').value.trim();
  const animal = t === 'loro' ? otro : d === 'cachorro' ? (t === 'gato' ? 'gatito cachorro' : 'cachorro') : `${t} ${d}`;
  const soy = n ? `Soy ${n}${animal ? ', ' + animal : ''}` : animal ? (t === 'loro' ? `Soy otra mascota (${animal})` : `Soy un ${animal}`) : 'Les escribe una mascota';
  const cosas = PRODUCTOS.filter(p => pedido.has(p.id)).map(p => p.pide);
  return `Hola, Espacio Animal. ${soy}${cosas.length ? ` y necesito ${lista(cosas)}` : ' y quiero hacer una consulta'}.${z ? ` Vivo en ${z}.` : ''}${cosas.length ? ' ¿Me pasan precio y cuándo llega?' : ''}`;
};

const pintar = () => {
  const m = mensaje();
  $('globo').textContent = m;
  $('mandar').href = $('flota').href = wa(m);
  $('animales').dataset.elegido = tipo();
  $('cuantos').textContent = pedido.size === 0 ? 'Pedido vacío' : pedido.size === 1 ? '1 cosa en el pedido' : `${pedido.size} cosas en el pedido`;
  for (const p of PRODUCTOS) {
    const si = pedido.has(p.id), art = $('p-' + p.id), b = art.querySelector('button');
    $('c-' + p.id).checked = si; art.classList.toggle('si', si);
    b.textContent = si ? 'Sacar del pedido' : 'Sumar al pedido';
    b.setAttribute('aria-label', `${b.textContent}: ${p.nombre}`);
  }
};
const alternar = id => { pedido.has(id) ? pedido.delete(id) : pedido.add(id); pintar(); };

$('chips').addEventListener('change', e => alternar(e.target.value));
$('estantes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) alternar(b.dataset.id); });
document.querySelectorAll('[name=tipo]').forEach(r => r.addEventListener('change', () => { cargarDetalle(); pintar(); }));
for (const id of ['nombre', 'zona', 'cual', 'detalle']) $(id).addEventListener('input', pintar);
$('form').addEventListener('submit', e => { e.preventDefault(); $('mandar').click(); });

// Los ojos siguen el mouse o el dedo
addEventListener('pointermove', e => {
  const r = $('animales').getBoundingClientRect();
  if (r.bottom < 0) return;
  const x = e.clientX - (r.left + r.width * .3), y = e.clientY - (r.top + r.height * .45), d = Math.hypot(x, y) || 1, k = Math.min(1, d / 160);
  $('animales').style.setProperty('--mx', (x / d * 6 * k).toFixed(1) + 'px');
  $('animales').style.setProperty('--my', (y / d * 6 * k).toFixed(1) + 'px');
}, {passive: true});

// Botón flotante: aparece cuando el mostrador sale de pantalla
const vista = new IntersectionObserver(([e]) => $('flota').classList.toggle('ver', !e.isIntersecting && e.boundingClientRect.top < 0));
vista.observe($('form'));

/* ----- Calculadora de la bolsa ----- */
let granos = '';
for (let i = 0; i < 90; i++) granos += `<ellipse cx="${36 + (i * 53) % 250}" cy="${74 + (i * 31) % 310}" rx="9" ry="6" transform="rotate(${i * 37} ${36 + (i * 53) % 250} ${74 + (i * 31) % 310})"/>`;
$('granos').innerHTML = granos;
const cuenta = () => {
  const g = +$('gramos').value, kg = +document.querySelector('[name=kg]:checked').value, dias = Math.floor(kg * 1000 / g);
  const f = new Date(); f.setDate(f.getDate() + dias);
  const fecha = f.toLocaleDateString('es-AR', {day: 'numeric', month: 'long'}), k = String(kg).replace('.', ',');
  $('o-peso').textContent = $('peso').value + ' kg'; $('o-gramos').textContent = g + ' g';
  $('dias').textContent = dias === 1 ? '1 día' : dias + ' días'; $('kilos').textContent = k + ' kg';
  $('fecha').textContent = `Si la abrís hoy, se termina cerca del ${fecha}.`;
  const baja = `translateY(${Math.round(250 * (1 - Math.min(1, dias / 60)))}px)`;
  $('nivel').style.transform = $('granos').style.transform = baja;
  $('reponer').href = wa(`Hola, Espacio Animal. Quiero coordinar la próxima bolsa de alimento de ${k} kg para que llegue antes del ${fecha}. Mi perro pesa ${$('peso').value} kg.`);
};
// Ración estimada para adulto: 130 x peso^0,75 kcal por día, con alimento de 3,6 kcal por gramo
$('peso').addEventListener('input', () => { $('gramos').value = Math.round(130 * Math.pow(+$('peso').value, .75) / 36) * 10; cuenta(); });
$('gramos').addEventListener('input', cuenta);
document.querySelectorAll('[name=kg]').forEach(r => r.addEventListener('change', cuenta));

/* ----- Abierto o cerrado, con la hora de Buenos Aires ----- */
const horario = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value]));
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min = +p.hour * 60 + +p.minute;
  const ahora = dia && TURNOS.find(t => min >= t[0] && min < t[1]), luego = dia && TURNOS.find(t => min < t[0]);
  const txt = ahora ? `Abierto hasta las ${ahora[1] / 60}` : luego ? `Cerrado, abre hoy a las ${luego[0] / 60}` : `Cerrado, abre ${dia === 6 ? 'el lunes' : 'mañana'} a las 9`;
  for (const id of ['estado', 'ahora']) { $(id).textContent = txt; $(id).classList.toggle('abierto', !!ahora); }
};
horario(); setInterval(horario, 60000);

$('mochila').href = wa('Hola, Espacio Animal. Quiero consultar por una mochila o transportadora. Mi mascota pesa: ');

/* ----- Animalito suelto: cruza la pantalla de vez en cuando ----- */
const PRIMERA = 4000, CADA = [14000, 24000]; // milisegundos: la primera vez y la pausa entre paseos
const pata = (x, y, c, b) => `<rect class="pata${b ? ' b' : ''}" x="${x}" y="${y}" width="17" height="42" rx="8" fill="${c}"/>`;
const SUELTOS = [
  {voces: ['¡Guau!', '¿Y mi comida?', 'Olí un snack'], svg: `<svg viewBox="0 0 200 150">${pata(58, 98, '#c9781f', 1)}${pata(122, 98, '#c9781f')}<path class="cola" d="M50 76C30 70 20 52 24 34c14 4 28 16 36 30Z" fill="#f4a340"/><rect x="42" y="58" width="106" height="54" rx="27" fill="#f4a340"/><path class="s" d="M74 61c14 20 34 20 46 0Z" fill="#7a3e12"/>${pata(46, 102, '#f4a340')}${pata(110, 102, '#f4a340', 1)}<path d="M128 40c0-32 52-32 54-4 14 0 16 26-2 28-6 16-52 16-52-24Z" fill="#f4a340"/><path d="M136 22c-20-4-26 26-16 44 12 4 22-8 24-24Z" fill="#7a3e12"/><circle cx="160" cy="36" r="4"/><ellipse cx="190" cy="42" rx="6" ry="5"/><path d="M176 56c6 2 10 0 12-3" fill="none" stroke-width="4"/><path d="M130 66l28 8" stroke="#2340a0" stroke-width="9"/></svg>`},
  {voces: ['Miau', 'No me sigas', '¿Hay piedritas?'], svg: `<svg viewBox="0 0 200 150">${pata(60, 98, '#7f879b', 1)}${pata(120, 98, '#7f879b')}<path class="cola" d="M56 82C24 78 14 44 30 14" fill="none" stroke-width="19"/><path class="cola" d="M56 82C24 78 14 44 30 14" fill="none" stroke="#a7afc2" stroke-width="9"/><rect x="44" y="64" width="102" height="46" rx="23" fill="#a7afc2"/><path class="s" d="M70 67h10l-3 20h-6Zm22 0h10l-3 20h-6Zm22 0h10l-3 20h-6Z" fill="#5d667e"/>${pata(48, 102, '#a7afc2')}${pata(112, 102, '#a7afc2', 1)}<path d="m130 34 2-26 18 14Zm30-10 18-14 4 26Z" fill="#a7afc2"/><circle cx="156" cy="48" r="29" fill="#a7afc2"/><ellipse cx="152" cy="44" rx="6" ry="8" fill="#b6e34a" stroke-width="3"/><ellipse cx="172" cy="44" rx="6" ry="8" fill="#b6e34a" stroke-width="3"/><path d="M160 54h8l-4 5Zm4 6c-2 6-8 6-11 3m11-3c2 6 8 6 11 3" fill="none" stroke-width="3.5"/></svg>`},
  {vuela: true, voces: ['¡Hola, hola!', '¡Envío sin cargo!'], svg: `<svg viewBox="0 0 200 150"><path d="M70 84 8 98l18 10-10 14 62-14Z" fill="#2340a0"/><path d="M58 90c10-34 70-44 96-30 10 30-30 60-66 56-16-2-28-10-30-26Z" fill="#45ad35"/><path class="s" d="M86 112c30 4 58-16 62-38-14 18-44 26-62 38Z" fill="#f4ee1f"/><circle cx="156" cy="56" r="25" fill="#45ad35"/><path class="s" d="M150 46c12-8 26 0 27 12-8 10-26 8-27-12Z" fill="#fff"/><circle cx="163" cy="52" r="4"/><path d="M176 46c18 0 20 18 10 28-2-8-8-10-14-10Z" fill="#df6d17"/><path class="ala" d="M82 84C66 50 74 22 96 6c20 22 34 50 30 74-10 10-32 12-44 4Z" fill="#2340a0"/></svg>`}
];
let turno = 0, paseo = null;
const azar = (a, b) => a + Math.random() * (b - a);
const parar = () => {
  if (!paseo || paseo.playState !== 'running') return;
  const s = $('suelto'), v = SUELTOS[(turno - 1) % SUELTOS.length].voces;
  $('voz').textContent = v[Math.floor(Math.random() * v.length)];
  paseo.pause(); s.classList.add('quieto');
  const este = paseo;
  setTimeout(() => { s.classList.remove('quieto'); if (este === paseo) este.play(); }, 1900);
};
const salir = () => {
  const s = $('suelto'), a = SUELTOS[turno++ % SUELTOS.length], izq = Math.random() < .5, ancho = s.offsetWidth, fin = innerWidth + 20;
  $('cuerpo').innerHTML = a.svg; $('cuerpo').classList.toggle('izq', izq);
  s.style.bottom = a.vuela ? azar(35, 60) + 'vh' : $('flota').classList.contains('ver') && innerWidth < 761 ? '82px' : '0';
  s.classList.add('anda');
  const x = [`translateX(${-ancho - 20}px)`, `translateX(${fin}px)`];
  paseo = s.animate({transform: izq ? x.reverse() : x}, {duration: (fin + ancho) / (a.vuela ? 210 : 125) * 1000, fill: 'both'});
  setTimeout(parar, paseo.effect.getTiming().duration * azar(.3, .6));
  paseo.onfinish = () => { s.classList.remove('anda'); setTimeout(salir, azar(...CADA)); };
};
$('cuerpo').addEventListener('click', parar);
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setTimeout(salir, PRIMERA);

cargarDetalle(); pintar(); cuenta();
}
