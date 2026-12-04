import React, { useState } from 'react';
import {
  Send, CalendarDays, ShieldCheck, Gauge, PackageSearch, MessageCircle, FileText, Workflow, Search,
  Accessibility, CreditCard, PenLine, Boxes, BarChart3, ShoppingBag, Images, Bot, Languages, Sparkles,
} from 'lucide-react';
import EjemplosMejoras from './EjemplosMejoras.jsx';

// Nuevas mejoras propuestas para Fotarto (cada una lleva el código de su tarjeta en el kanban del proyecto)
const BLOQUES = [
  { id: 'web', nombre: 'Web' },
  { id: 'calidad', nombre: 'Calidad' },
  { id: 'negocio', nombre: 'Negocio' },
  { id: 'clientes', nombre: 'Clientes' },
];

const MEJORAS = [
  { id: 'FOT-11', bloque: 'web', prioridad: 'Alta', icono: Send, titulo: 'Formulario de contacto que envía',
    texto: 'Hoy el formulario de Contacto es de demostración. Lo conectaremos para que tu mensaje nos llegue de verdad o se abra WhatsApp con el texto ya escrito.' },
  { id: 'FOT-12', bloque: 'web', prioridad: 'Alta', icono: CalendarDays, titulo: 'Reserva de salas con calendario real',
    texto: 'Verás los huecos libres de Multiusos, Cine de Acción y Eventos BBC y reservarás sin llamar. Es la primera fase de nuestro plan digital.' },
  { id: 'FOT-13', bloque: 'web', prioridad: 'Alta', icono: ShieldCheck, titulo: 'Privacidad y cookies (RGPD)',
    texto: 'Trabajamos con fotos de familias y de menores, y CRÉAME usa tu cámara. Explicaremos qué datos guardamos y dejaremos claro que tu foto se procesa en tu propio dispositivo.' },
  { id: 'FOT-14', bloque: 'web', prioridad: 'Alta', icono: Gauge, titulo: 'Web más ligera en el móvil',
    texto: 'El lector de agendas y la detección facial solo se descargarán cuando los uses, y las fotos pasarán a WebP para que la portada abra al momento con datos móviles.' },
  { id: 'FOT-17', bloque: 'web', prioridad: 'Media', icono: PackageSearch, titulo: 'Sigue tu encargo',
    texto: 'Escribe tu número de encargo (por ejemplo FOT-042) y mira si está en modelado, impresión, pintado o listo para recoger. Es nuestro tablero Kanban, sin datos personales.' },
  { id: 'FOT-18', bloque: 'web', prioridad: 'Media', icono: MessageCircle, titulo: 'WhatsApp, mapa y horario',
    texto: 'Un botón para escribirnos por WhatsApp desde cualquier página, el mapa para llegar al estudio y nuestro horario de apertura.' },
  { id: 'FOT-15', bloque: 'calidad', prioridad: 'Media', icono: FileText, titulo: 'README actualizado',
    texto: 'La ficha del proyecto en GitHub explicará las secciones de la web, las herramientas usadas y cómo se publica.' },
  { id: 'FOT-16', bloque: 'calidad', prioridad: 'Media', icono: Workflow, titulo: 'Publicación automática',
    texto: 'La web se compilará y publicará sola en cada cambio, sin subir archivos a mano y con menos errores.' },
  { id: 'FOT-19', bloque: 'calidad', prioridad: 'Media', icono: Search, titulo: 'Vista previa y buscadores',
    texto: 'Al compartir el enlace por WhatsApp o Teams saldrá una imagen y un texto de Fotarto, y los buscadores nos encontrarán mejor.' },
  { id: 'FOT-20', bloque: 'calidad', prioridad: 'Media', icono: Accessibility, titulo: 'Más accesible',
    texto: 'Textos alternativos en todas las imágenes, mejor contraste, navegación con teclado y menos animación para quien lo prefiera.' },
  { id: 'FOT-21', bloque: 'negocio', prioridad: 'Media', icono: CreditCard, titulo: 'Señal con Bizum o tarjeta',
    texto: 'Al reservar una sala o un pack BBC podrás pagar la señal en línea. Adiós al recibo de papel.' },
  { id: 'FOT-23', bloque: 'negocio', prioridad: 'Media', icono: Boxes, titulo: 'Stock de resina con alertas',
    texto: 'Cada impresión descuenta la resina gastada y AlexIA avisa al 15 %, para que ningún Funko se quede a medias.' },
  { id: 'FOT-22', bloque: 'negocio', prioridad: 'Baja', icono: PenLine, titulo: 'Firma digital de contratos BBC',
    texto: 'Los contratos de bodas, bautizos y comuniones se firmarán en la tablet del mostrador o desde un enlace.' },
  { id: 'FOT-24', bloque: 'negocio', prioridad: 'Baja', icono: BarChart3, titulo: 'Panel de rentabilidad por sala',
    texto: 'Horas reservadas, ingresos por sala y Funkos vendidos al mes, para decidir con datos y no a ojo.' },
  { id: 'FOT-25', bloque: 'negocio', prioridad: 'Baja', icono: ShoppingBag, titulo: 'Tienda online de Funkos',
    texto: 'Diseña tu Funko en CRÉAME, cómpralo aquí mismo y recíbelo en casa.' },
  { id: 'FOT-26', bloque: 'clientes', prioridad: 'Baja', icono: Images, titulo: 'Galería y opiniones',
    texto: 'Antes y después de nuestras restauraciones, Funkos terminados y lo que dicen nuestros clientes.' },
  { id: 'FOT-27', bloque: 'clientes', prioridad: 'Baja', icono: Bot, titulo: 'Asistente de dudas',
    texto: 'AlexIA, ClaudIA y SonIA responderán tus preguntas sobre precios, horarios y reservas dentro de la web.' },
  { id: 'FOT-28', bloque: 'clientes', prioridad: 'Baja', icono: Languages, titulo: 'Web en inglés',
    texto: 'Un selector de idioma para turistas y clientes de fuera. Muy en la línea de un nombre en esperanto.' },
];

const ESTILO_PRIORIDAD = {
  Alta: 'bg-[#00E5FF] text-[#0B0C10]',
  Media: 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/50',
  Baja: 'bg-[#8D93AB]/15 text-[#8D93AB] border border-[#8D93AB]/40',
};

export default function Mejoras({ agenda }) {
  const [filtro, setFiltro] = useState('todas');
  const lista = filtro === 'todas' ? MEJORAS : MEJORAS.filter((m) => m.bloque === filtro);
  const cuenta = (p) => MEJORAS.filter((m) => m.prioridad === p).length;

  return (
    <div className="animate-in">
      <h2 className="text-3xl md:text-5xl font-playfair font-bold text-[#00E5FF] mb-4">Nuevas mejoras</h2>
      <p className="text-lg text-[#8D93AB] mb-8 max-w-4xl leading-relaxed">
        Fotarto no deja de evolucionar. Estas son las próximas mejoras que hemos propuesto para la web y el estudio,
        ordenadas por prioridad. Cada una tiene su tarjeta en nuestro <strong className="text-white">tablero Kanban</strong>, con su código, para seguirla hasta que esté terminada.
      </p>

      {/* Resumen por prioridad */}
      <div className="grid grid-cols-3 gap-3 md:gap-5 mb-8 max-w-2xl">
        {['Alta', 'Media', 'Baja'].map((p) => (
          <div key={p} className="p-3 md:p-5 rounded-xl bg-[#151720] border border-[#8D93AB]/30 text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#00E5FF]">{cuenta(p)}</div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-[#8D93AB] mt-1">Prioridad {p.toLowerCase()}</div>
          </div>
        ))}
      </div>

      {/* Ejemplos interactivos */}
      <EjemplosMejoras agenda={agenda} />

      <h3 className="text-2xl md:text-3xl font-playfair font-bold text-white mb-4">Todas las mejoras</h3>

      {/* Filtros */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 mb-6" role="group" aria-label="Filtrar mejoras">
        {[{ id: 'todas', nombre: `Todas (${MEJORAS.length})` }, ...BLOQUES].map((b) => (
          <button key={b.id} type="button" onClick={() => setFiltro(b.id)} aria-pressed={filtro === b.id}
            className={`shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full border text-sm font-semibold transition-colors ${filtro === b.id
              ? 'border-[#00E5FF] bg-[#00E5FF]/10 text-[#00E5FF]'
              : 'border-[#8D93AB]/40 text-[#8D93AB] hover:text-white hover:border-[#8D93AB]'}`}>
            {b.nombre}
          </button>
        ))}
      </div>

      {/* Tarjetas */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
        {lista.map(({ id, prioridad, icono: Icono, titulo, texto }) => (
          <article key={id} className="p-4 md:p-6 border border-[#8D93AB]/30 rounded-xl bg-gradient-to-b from-[#151720] to-[#0B0C10] hover:border-[#00E5FF] transition-colors group flex flex-col">
            <div className="flex items-start justify-between gap-3 mb-3">
              <Icono className="w-9 h-9 md:w-10 md:h-10 text-[#8D93AB] group-hover:text-[#00E5FF] transition-colors shrink-0" />
              <div className="flex flex-col items-end gap-1">
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${ESTILO_PRIORIDAD[prioridad]}`}>{prioridad}</span>
                <span className="text-[11px] font-mono text-[#8D93AB]">{id}</span>
              </div>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-tight">{titulo}</h3>
            <p className="text-[#8D93AB] text-sm leading-relaxed">{texto}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 p-5 md:p-6 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/5 flex gap-4 items-start max-w-4xl">
        <Sparkles className="w-7 h-7 text-[#00E5FF] shrink-0 mt-0.5" />
        <p className="text-[#8D93AB] leading-relaxed">
          <strong className="text-white">Nuestro orden:</strong> primero lo que la web ya promete (contacto, reservas y privacidad),
          después la velocidad y el mantenimiento, y por último las mejoras de negocio, siguiendo las fases de nuestro plan:
          datos, flujo y automatización.
        </p>
      </div>
    </div>
  );
}
