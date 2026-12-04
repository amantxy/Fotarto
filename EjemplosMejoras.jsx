import React, { useMemo, useState } from 'react';
import { CalendarDays, PackageSearch, Boxes, Send, BarChart3, CheckCircle2, AlertTriangle, MessageCircle, RotateCcw } from 'lucide-react';
import { DIAS, SALAS, AGENDA_INICIAL, hora } from './Transformacion.jsx';

// ---------------------------------------------------------------------------
// Ejemplos interactivos de las nuevas mejoras (todo simulado en el navegador)
// ---------------------------------------------------------------------------

function Ejemplo({ codigo, icono: I, titulo, antes, children }) {
  return (
    <article className="min-w-0 p-4 sm:p-6 rounded-xl border border-[#8D93AB]/30 bg-[#151720]">
      <div className="flex items-start gap-3 mb-3">
        <span className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center border-2 border-[#00E5FF] bg-[#00E5FF]/10 text-[#00E5FF]"><I className="w-5 h-5" /></span>
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-[#8D93AB]">Ejemplo · {codigo}</p>
          <h4 className="text-lg md:text-xl font-bold text-white leading-tight">{titulo}</h4>
        </div>
      </div>
      <p className="text-sm text-[#8D93AB] mb-4"><span className="text-[#F28482] font-semibold">Antes:</span> {antes}</p>
      {children}
    </article>
  );
}

const btn = 'px-3 py-1.5 rounded-md text-sm font-semibold transition-colors';
const btnPrin = `${btn} bg-[#00E5FF] text-[#0B0C10] hover:bg-white`;
const btnSec = `${btn} border border-[#8D93AB]/40 text-[#8D93AB] hover:text-white hover:border-[#8D93AB]`;

// ---------- 1. Reserva de salas con calendario real ----------
const HORAS_RES = Array.from({ length: 12 }, (_, i) => (9 + i) * 60); // 9:00 a 20:00

function Reservas({ agenda }) {
  const [sala, setSala] = useState('multiusos');
  const [dia, setDia] = useState(0);
  const [mias, setMias] = useState([]);
  const [aviso, setAviso] = useState(null);
  const ocupada = (ini) => (agenda?.reservas || AGENDA_INICIAL.reservas).some((r) => r.sala === sala && r.dia === dia && ini < r.inicio + r.dur && r.inicio < ini + 60);
  const mia = (ini) => mias.find((m) => m.sala === sala && m.dia === dia && m.ini === ini);
  const pulsar = (ini) => {
    if (ocupada(ini)) { setAviso({ ok: false, t: `Las ${hora(ini)} ya están ocupadas en ${SALAS[sala].corto}: el calendario no deja solapar reservas.` }); return; }
    if (mia(ini)) { setMias((l) => l.filter((m) => m !== mia(ini))); setAviso(null); return; }
    const id = `R-${String(201 + mias.length).padStart(3, '0')}`;
    setMias((l) => [...l, { id, sala, dia, ini }]);
    setAviso({ ok: true, t: `Reserva ${id} confirmada: ${SALAS[sala].nombre}, ${DIAS[dia]} a las ${hora(ini)}. Te llega el resumen y el enlace para pagar la señal.` });
  };
  return (
    <Ejemplo codigo="FOT-12" icono={CalendarDays} titulo="Reserva tu sala en tiempo real"
      antes="una agenda de papel en el mostrador, llamadas y dos reservas a la misma hora en la misma sala.">
      <div className="flex flex-wrap gap-2 mb-3">
        {Object.entries(SALAS).map(([k, s]) => (
          <button key={k} type="button" onClick={() => { setSala(k); setAviso(null); }}
            className={`${btn} border ${sala === k ? 'text-[#0B0C10]' : 'text-[#8D93AB] border-[#8D93AB]/40 hover:text-white'}`}
            style={sala === k ? { background: s.color, borderColor: s.color } : undefined}>{s.corto}</button>
        ))}
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto mb-4">
        {DIAS.map((d, i) => (
          <button key={d} type="button" onClick={() => { setDia(i); setAviso(null); }}
            className={`shrink-0 ${btn} border ${dia === i ? 'border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/10' : 'border-[#8D93AB]/40 text-[#8D93AB] hover:text-white'}`}>{d}</button>
        ))}
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {HORAS_RES.map((ini) => {
          const o = ocupada(ini), m = mia(ini);
          return (
            <button key={ini} type="button" onClick={() => pulsar(ini)}
              className={`py-2 rounded-md text-sm font-semibold border transition-colors ${o ? 'border-[#2A2D36] bg-[#2A2D36]/60 text-[#5C6170] line-through cursor-not-allowed'
                : m ? 'border-[#00E5FF] bg-[#00E5FF] text-[#0B0C10]' : 'border-[#8D93AB]/40 text-white hover:border-[#00E5FF]'}`}>
              {hora(ini)}<span className="block text-[10px] font-normal opacity-80">{o ? 'Ocupado' : m ? m.id : 'Libre'}</span>
            </button>
          );
        })}
      </div>
      {aviso && (
        <p className={`mt-4 p-3 rounded-md text-sm flex gap-2 ${aviso.ok ? 'border border-[#00E5FF]/50 bg-[#00E5FF]/10 text-white' : 'border border-[#F28482]/50 bg-[#F28482]/10 text-white'}`}>
          {aviso.ok ? <CheckCircle2 className="w-5 h-5 shrink-0 text-[#00E5FF]" /> : <AlertTriangle className="w-5 h-5 shrink-0 text-[#F28482]" />}{aviso.t}
        </p>
      )}
      <p className="text-xs text-[#8D93AB] mt-3">Los huecos ocupados salen de la agenda de «De dónde venimos». Toca una hora libre para reservarla y otra vez para anularla.</p>
    </Ejemplo>
  );
}

// ---------- 2. Sigue tu encargo ----------
const FASES = ['Recibido', 'Modelado 3D', 'Aprobación', 'Impresión', 'Pintado y control', 'Listo para recoger', 'Entregado'];
const ENCARGOS = {
  'FOT-048': { t: 'Funko pareja con gorro de lana', f: 0 },
  'FOT-045': { t: 'Funko con gafas y barba', f: 1 },
  'FOT-043': { t: 'Funko con diadema', f: 2, nota: 'Esperamos tu aprobación de la vista previa (te la enviamos por WhatsApp).' },
  'FOT-042': { t: 'Funko con sombrero', f: 3, nota: 'Imprimiéndose en resina premium. Tiempo estimado: 4 h.' },
  'FOT-041': { t: 'Funko de comunión', f: 4, nota: 'En control de calidad: repasamos el color del pelo antes de entregarlo.' },
  'FOT-040': { t: 'Funko de mascota', f: 5, nota: '¡Ya puedes pasar a recogerlo! De lunes a sábado de 10:00 a 20:00.' },
  'FOT-039': { t: 'Funko de jubilación', f: 6 },
};

function Seguimiento() {
  const [txt, setTxt] = useState('FOT-042');
  const [cod, setCod] = useState('FOT-042');
  const buscar = (c) => { const v = c.trim().toUpperCase().replace(/^FOT-?/, 'FOT-').replace(/^(\d)/, 'FOT-$1'); setTxt(v); setCod(v); };
  const e = ENCARGOS[cod];
  return (
    <Ejemplo codigo="FOT-17" icono={PackageSearch} titulo="Sigue tu encargo con su número"
      antes="el cliente llamaba para preguntar y nadie sabía si su Funko estaba en el taller o en el mostrador.">
      <form className="flex gap-2 mb-3" onSubmit={(ev) => { ev.preventDefault(); buscar(txt); }}>
        <input value={txt} onChange={(ev) => setTxt(ev.target.value)} aria-label="Número de encargo"
          className="flex-1 min-w-0 bg-[#0B0C10] border border-[#8D93AB]/50 rounded-md px-3 py-2 text-white font-mono uppercase focus:outline-none focus:border-[#00E5FF]" placeholder="FOT-042" />
        <button type="submit" className={btnPrin}>Buscar</button>
      </form>
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className="text-xs text-[#8D93AB] self-center mr-1">Prueba:</span>
        {Object.keys(ENCARGOS).map((k) => <button key={k} type="button" onClick={() => buscar(k)} className="px-2 py-0.5 rounded font-mono text-xs border border-[#8D93AB]/40 text-[#8D93AB] hover:text-[#00E5FF] hover:border-[#00E5FF]">{k}</button>)}
      </div>
      {e ? (
        <div>
          <p className="text-white font-bold mb-3">{cod} · {e.t}</p>
          <ol className="space-y-1.5">
            {FASES.map((f, i) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className={`w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center ${i < e.f ? 'bg-[#00E5FF] border-[#00E5FF]' : i === e.f ? 'border-[#00E5FF] animate-pulse' : 'border-[#2A2D36]'}`}>
                  {i < e.f && <CheckCircle2 className="w-3.5 h-3.5 text-[#0B0C10]" />}
                </span>
                <span className={i === e.f ? 'text-[#00E5FF] font-semibold' : i < e.f ? 'text-white' : 'text-[#5C6170]'}>{f}</span>
              </li>
            ))}
          </ol>
          {e.nota && <p className="mt-3 text-sm text-white p-3 rounded-md bg-[#0B0C10] border border-[#8D93AB]/30">{e.nota}</p>}
        </div>
      ) : <p className="text-sm text-[#F28482]">No encontramos el encargo {cod}. Revisa el número de tu resguardo.</p>}
      <p className="text-xs text-[#8D93AB] mt-3">Solo se ve el número y la fase: ningún dato personal.</p>
    </Ejemplo>
  );
}

// ---------- 3. Stock de resina con alertas ----------
const BOTE = 1000, FUNKO = 118, MINIMO = 0.15;

function Stock() {
  const [g, setG] = useState(420);
  const [log, setLog] = useState([]);
  const [pedido, setPedido] = useState(false);
  const pct = g / BOTE;
  const imprimir = () => {
    if (g < FUNKO) { setLog((l) => [`Impresión bloqueada antes de empezar: quedan ${g} g y el Funko necesita ${FUNKO} g.`, ...l]); return; }
    const n = g - FUNKO; setG(n);
    const msgs = [`Funko impreso: −${FUNKO} g. Quedan ${n} g.`];
    if (n / BOTE <= MINIMO && !pedido) { setPedido(true); msgs.unshift('AlexIA: stock por debajo del 15 %. Pedido de 2 botes enviado al proveedor.'); }
    setLog((l) => [...msgs, ...l]);
  };
  const reponer = () => { setG((x) => Math.min(x + 2 * BOTE, 3 * BOTE)); setPedido(false); setLog((l) => ['Llegan 2 botes del proveedor: +2.000 g.', ...l]); };
  const alto = Math.min(1, pct);
  const color = pct <= MINIMO ? '#F28482' : pct <= 0.3 ? '#FFD166' : '#00E5FF';
  return (
    <Ejemplo codigo="FOT-23" icono={Boxes} titulo="Resina controlada, sin sustos"
      antes="el stock se miraba «a ojo» y una impresión se quedó a medias con el bote vacío.">
      <div className="flex gap-5 items-end">
        <div className="relative w-20 h-36 shrink-0 rounded-b-xl rounded-t-md border-2 border-[#8D93AB]/60 overflow-hidden bg-[#0B0C10]">
          <div className="absolute bottom-0 inset-x-0 transition-all duration-500" style={{ height: `${alto * 100}%`, background: color, opacity: 0.85 }} />
          <div className="absolute inset-x-0 border-t border-dashed border-white/60" style={{ bottom: `${MINIMO * 100}%` }} />
          <span className="absolute inset-x-0 top-1 text-center text-[10px] text-white/80">15 %</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-3xl font-bold" style={{ color }}>{g} g</p>
          <p className="text-xs text-[#8D93AB] mb-3">de resina premium · cada Funko gasta {FUNKO} g</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={imprimir} className={btnPrin}>Imprimir un Funko</button>
            <button type="button" onClick={reponer} className={btnSec}>Recibir pedido</button>
          </div>
        </div>
      </div>
      <ul className="mt-4 space-y-1 text-sm max-h-32 overflow-auto">
        {log.length === 0 && <li className="text-[#8D93AB]">Pulsa «Imprimir un Funko» varias veces y mira qué pasa al bajar del 15 %.</li>}
        {log.map((m, i) => <li key={log.length - i} className={m.startsWith('AlexIA') || m.startsWith('Impresión bloqueada') ? 'text-[#FFD166]' : 'text-[#C9CDD8]'}>• {m}</li>)}
      </ul>
    </Ejemplo>
  );
}

// ---------- 4. Contacto que envía de verdad (registro único) ----------
function Contacto() {
  const [f, setF] = useState({ nombre: '', servicio: 'Tu Funko en 3D', detalle: '' });
  const [hecho, setHecho] = useState(null);
  const enviar = (e) => {
    e.preventDefault();
    if (!f.nombre.trim()) return;
    setHecho({ id: 'FOT-049', ...f, nombre: f.nombre.trim().split(' ')[0] });
  };
  return (
    <Ejemplo codigo="FOT-11" icono={Send} titulo="Escribe una vez, llega a todo el equipo"
      antes="el formulario no enviaba nada y los datos se copiaban tres veces: agenda, recibo y cuaderno.">
      {!hecho ? (
        <form onSubmit={enviar} className="space-y-3">
          <input value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} placeholder="Tu nombre (inventado)" aria-label="Nombre"
            className="w-full bg-[#0B0C10] border border-[#8D93AB]/50 rounded-md px-3 py-2 text-white focus:outline-none focus:border-[#00E5FF]" />
          <select value={f.servicio} onChange={(e) => setF({ ...f, servicio: e.target.value })} aria-label="Servicio"
            className="w-full bg-[#0B0C10] border border-[#8D93AB]/50 rounded-md px-3 py-2 text-white focus:outline-none focus:border-[#00E5FF]">
            {['Tu Funko en 3D', 'Sala Multiusos', 'Sala Cine de Acción', 'Pack Comunión/Bautizo', 'Restauración de fotos'].map((s) => <option key={s}>{s}</option>)}
          </select>
          <input value={f.detalle} onChange={(e) => setF({ ...f, detalle: e.target.value })} placeholder="Un detalle (pelo castaño, con gafas…)" aria-label="Detalle"
            className="w-full bg-[#0B0C10] border border-[#8D93AB]/50 rounded-md px-3 py-2 text-white focus:outline-none focus:border-[#00E5FF]" />
          <button type="submit" className={`${btnPrin} w-full py-2`}>Enviar solicitud</button>
          <p className="text-xs text-[#8D93AB]">Es un ejemplo: no se envía nada fuera de tu navegador.</p>
        </form>
      ) : (
        <div className="space-y-3">
          <div className="p-3 rounded-md border border-[#00E5FF]/50 bg-[#00E5FF]/10 text-sm text-white">
            <p className="font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#00E5FF]" /> Ficha {hecho.id} creada una sola vez</p>
            <p className="text-[#C9CDD8] mt-1">{hecho.servicio}{hecho.detalle ? ` · ${hecho.detalle}` : ''}. Se crea también la carpeta segura del cliente y la tarjeta en el Kanban.</p>
          </div>
          <div className="ml-auto max-w-[85%] p-3 rounded-lg rounded-tr-none bg-[#1f3b33] text-sm text-white">
            <p className="text-[11px] text-[#7fe0b0] flex items-center gap-1 mb-1"><MessageCircle className="w-3 h-3" /> WhatsApp de Fotarto</p>
            Hola {hecho.nombre}, hemos recibido tu solicitud {hecho.id} de «{hecho.servicio}». Te escribimos hoy mismo para confirmar. ¡Gracias!
          </div>
          <button type="button" onClick={() => { setHecho(null); setF({ nombre: '', servicio: 'Tu Funko en 3D', detalle: '' }); }} className={`${btnSec} inline-flex items-center gap-1.5`}><RotateCcw className="w-4 h-4" /> Probar otra vez</button>
        </div>
      )}
    </Ejemplo>
  );
}

// ---------- 5. Panel de rentabilidad por sala ----------
const PRECIO_HORA = { multiusos: 30, cine: 45, bbc: 50 };

function Panel({ agenda }) {
  const datos = useMemo(() => Object.keys(SALAS).map((k) => {
    const min = (agenda?.reservas || AGENDA_INICIAL.reservas).filter((r) => r.sala === k).reduce((s, r) => s + r.dur, 0);
    return { k, horas: min / 60, euros: Math.round((min / 60) * PRECIO_HORA[k]) };
  }), [agenda]);
  const max = Math.max(1, ...datos.map((d) => d.euros));
  const mejor = [...datos].sort((a, b) => b.euros - a.euros)[0];
  return (
    <Ejemplo codigo="FOT-24" icono={BarChart3} titulo="¿Qué sala es más rentable?"
      antes="los tickets se sumaban a mano y nadie sabía qué sala daba más dinero.">
      <div className="space-y-3">
        {datos.map((d) => (
          <div key={d.k}>
            <div className="flex justify-between text-sm mb-1"><span className="text-white font-semibold">{SALAS[d.k].corto}</span><span className="text-[#8D93AB]">{String(d.horas).replace('.', ',')} h · <strong className="text-white">{d.euros} €</strong></span></div>
            <div className="h-3 rounded-full bg-[#0B0C10] overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${(d.euros / max) * 100}%`, background: SALAS[d.k].color }} /></div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-white">Esta semana gana <strong style={{ color: SALAS[mejor.k].color }}>{SALAS[mejor.k].nombre}</strong>.</p>
      <p className="text-xs text-[#8D93AB] mt-2">Calculado con la agenda de «De dónde venimos» y precios por hora de ejemplo ({PRECIO_HORA.multiusos} €, {PRECIO_HORA.cine} € y {PRECIO_HORA.bbc} €). Si cambias la agenda, cambia el panel.</p>
    </Ejemplo>
  );
}

export default function EjemplosMejoras({ agenda }) {
  return (
    <div className="mb-12">
      <h3 className="text-2xl md:text-3xl font-playfair font-bold text-white mb-2">Pruébalas antes de que lleguen</h3>
      <p className="text-[#8D93AB] mb-6 max-w-4xl">Cinco de las mejoras ya funcionan aquí como ejemplo. Todo es simulado: nada sale de tu navegador.</p>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2 gap-4 md:gap-6 items-start">
        <Reservas agenda={agenda} />
        <Seguimiento />
        <Stock />
        <Contacto />
        <div className="lg:col-span-2"><Panel agenda={agenda} /></div>
      </div>
    </div>
  );
}
