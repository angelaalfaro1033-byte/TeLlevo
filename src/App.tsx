import { Fragment, useRef } from 'react'
import leaderPhoto from './assets/ledi-johana.jpg'
import brandLogo from './assets/tellevo-logo.png'
import drakionLogo from './assets/drakion-tech.png'
import useLeader, { formatPhone } from './useLeader'
import useMotion, { useQuoteMotion } from './useMotion'

const icons = {
  shield: 'M12 22s7-3.5 7-10V6l-7-3-7 3v6c0 6.5 7 10 7 10Z M9 12l2 2 4-4',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M12 6v6l4 2',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z M9 3v15 M15 6v15',
  wallet: 'M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-2 M3 7a2 2 0 0 0 2 2h15a1 1 0 0 1 1 1v5h-6a3 3 0 1 1 0-6 M16 12h.01',
  car: 'm5 11 1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11 M5 11a2 2 0 0 0-2 2v4h18v-4a2 2 0 0 0-2-2H5Z M5 17v2 M19 17v2 M7 14h.01 M17 14h.01',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z M14 2v6h6 M8 12h8 M8 16h8',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2',
  chart: 'M3 3v18h18 M8 16v-3 M13 16V8 M18 16V5',
  radar: 'M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l8-8 M12 12h.01',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  receipt: 'M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2V3Z M9 9h6 M9 13h6',
  tag: 'M20 13l-7 7-10-10V3h7l10 10Z M7.5 7.5h.01',
  chat: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3.4A8.5 8.5 0 1 1 21 11.5Z M8 12h.01 M12 12h.01 M16 12h.01',
  bot: 'M12 4V2 M8 4h8 M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z M8 13v2 M16 13v2',
  send: 'm22 2-7 20-4-9-9-4 20-7Z M22 2 11 13',
  phone: 'M22 16.8v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.9-2.8 18 18 0 0 1-5.5-5.5 18 18 0 0 1-2.8-8A2 2 0 0 1 5.6 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.5 2l-1.3 1.2a14 14 0 0 0 4 4l1.3-1.2a2 2 0 0 1 2-.5l3 .5a2 2 0 0 1 2.4 2.1Z',
  audio: 'M3 10v4 M7 6v12 M12 3v18 M17 6v12 M21 10v4',
  alarm: 'M4 20h16 M6 20v-8a6 6 0 0 1 12 0v8 M12 2v1 M4 5l2 2 M20 5l-2 2 M9 16v-3',
  mail: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M3 7l9 6 9-6',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M17.5 6.5h.01',
  whatsapp: 'M21 11.7a9 9 0 0 1-13.3 7.9L3 21l1.4-4.5A9 9 0 1 1 21 11.7Z M9 8l-1 1c0 3 3 6 6 6l1-1-2-1-1 1a7 7 0 0 1-3-3l1-1-1-2Z',
  waze: 'M20 11a7 7 0 0 1-7 7H8a5 5 0 0 1-5-4c2 0 3-1 3-3a7 7 0 0 1 14 0Z M9 19v1 M16 19v1 M10 10h.01 M16 10h.01 M11 13q2 2 4 0',
} as const

const filledIcons = {
  play: 'M3 3.3v17.4c0 .8.8 1.3 1.5.9l10.1-9.6L4.5 2.4c-.7-.4-1.5.1-1.5.9Zm12.7 7.6 2.6-2.5L6.8 2.6l8.9 8.3Zm0 2.2-8.9 8.3 11.5-5.8-2.6-2.5Zm3.9-4-3 2.9 3 2.9 2.4-1.3a1.8 1.8 0 0 0 0-3.2l-2.4-1.3Z',
  apple: 'M17.2 12.2c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.8-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.7-1.5 0-2.9.9-3.7 2.2-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.6 2.3 2.8 2.2 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.8-1.1-2.8-3.6ZM15 5.7c.6-.7 1.1-1.7 1-2.7-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.4Z',
  tiktok: 'M14 2h3c.2 2.7 1.7 4.3 4 4.6v3a8 8 0 0 1-4-1.3v7.4a6.3 6.3 0 1 1-6.3-6.3h.8v3.1h-.8a3.2 3.2 0 1 0 3.3 3.2V2Z',
  facebook: 'M14 22v-9h3l.5-3H14V8c0-1 .4-2 2-2h2V3.3c-.5-.1-1.7-.3-2.8-.3C12.3 3 11 4.7 11 7.8V10H8v3h3v9h3Z',
} as const

type IconName = keyof typeof icons | keyof typeof filledIcons

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      {name in filledIcons
        ? <path fill="currentColor" d={filledIcons[name as keyof typeof filledIcons]} />
        : <path data-stroke pathLength={1} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d={icons[name as keyof typeof icons]} />}
    </svg>
  )
}

const benefits = [
  { icon: 'shield', title: 'Seguridad', text: 'Conductores verificados y viajes monitoreados.' },
  { icon: 'bolt', title: 'Rapidez', text: 'Pide tu servicio y te recogemos en minutos.' },
  { icon: 'map', title: 'Tiempo real', text: 'Sigue tu ruta y tu conductor en el mapa.' },
  { icon: 'wallet', title: 'Tarifas justas', text: 'Conoce el valor de tu viaje antes de pedirlo.' },
] as const

const platform = [
  { name: 'Gestión y control', items: [
    { icon: 'file', title: 'Gestión documental de vehículos' },
    { icon: 'user', title: 'Gestión documental de conductores' },
    { icon: 'chart', title: 'Indicadores de servicio' },
    { icon: 'radar', title: 'Monitoreo de servicios' },
    { icon: 'pin', title: 'Gestión y control de pistas inteligentes (zonas de abordaje)' },
    { icon: 'receipt', title: 'Facturación de servicio empresarial' },
  ] },
  { name: 'Atención y comunicación', items: [
    { icon: 'tag', title: 'Ofertas de servicios' },
    { icon: 'chat', title: 'Chat' },
    { icon: 'bot', title: 'Integración de WhatsApp Bot' },
    { icon: 'send', title: 'Envío de servicios por distancia y ofertas' },
    { icon: 'phone', title: 'IVR para atención automatizada de llamadas telefónicas' },
    { icon: 'audio', title: 'Agente de voz potenciado por Inteligencia Artificial' },
  ] },
  { name: 'Pagos y seguridad', items: [
    { icon: 'wallet', title: 'Pagos electrónicos para clientes y conductores' },
    { icon: 'alarm', title: 'Botón de pánico' },
    { icon: 'phone', extra: ['whatsapp', 'waze', 'pin'], title: 'Llamada de voz, llamada por WhatsApp, Waze y Google Maps para recoger al usuario' },
  ] },
] as const

const stores = [
  { icon: 'play', label: 'Disponible en', name: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.user.tellevo', primary: true },
  { icon: 'apple', label: 'Descárgala en el', name: 'App Store', href: 'https://apps.apple.com/co/app/te-llevo-ibague/id6820285034', primary: false },
] as const

const steps = [
  { title: 'Descarga la app', text: 'Gratis en Google Play y App Store.' },
  { title: 'Marca tu destino', text: 'Elige a dónde vas y confirma tu servicio.' },
  { title: '¡Te llevamos!', text: 'Relájate y disfruta un viaje seguro.' },
]

const socials = [
  { icon: 'whatsapp', name: 'WhatsApp', href: 'https://wa.me/573142241002' },
  { icon: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/@tellevo.movilidad6' },
  { icon: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/tellevomovilidadinteligente' },
  { icon: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/share/1Pm8AoWcgv/' },
] as const

const lift = 'transition-[translate] duration-200 motion-safe:hover:-translate-y-0.5'
const panel = `spotlight relative rounded-[22px] border border-white/8 bg-linear-to-br from-white/5 to-white/[.015] ${lift}`
const gutters = 'px-6 min-[400px]:px-8 lg:mx-auto lg:max-w-[2200px] lg:px-[4vw]'
const external = { target: '_blank', rel: 'noopener noreferrer' }
const kicker = 'text-[11px] leading-relaxed font-bold tracking-[.23em] text-lime uppercase'

/** Parte un texto en palabras animables; con `mask` cada una sube desde detrás de un borde. */
function Words({ text, mask = true, className = '' }: { text: string; mask?: boolean; className?: string }) {
  return text.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className={mask ? 'word-mask' : undefined}><span data-word className={`inline-block ${className}`}>{word}</span></span>
    </Fragment>
  ))
}

function Brand() {
  return <img data-hero-logo src={brandLogo} alt="TeLlevo · Movilidad Inteligente" width={1350} height={340} className="mx-auto h-auto w-full max-w-[380px] lg:mx-0" />
}

function MapArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 234 424" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="map-base" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#13284a" /><stop offset="1" stopColor="#070b14" />
        </linearGradient>
        <linearGradient id="map-route" x1="45" y1="255" x2="183" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00b37b" /><stop offset="1" stopColor="#fde104" />
        </linearGradient>
        <pattern id="map-grid" width="15" height="15" patternUnits="userSpaceOnUse">
          <path d="M0 15V0h15" stroke="#9fb5dd" strokeOpacity=".14" fill="none" />
        </pattern>
      </defs>
      <path fill="url(#map-base)" d="M0 0h234v424H0z" />
      <path fill="url(#map-grid)" d="M0 0h234v424H0z" />
      <path fill="#143442" opacity=".75" d="m0 107 53-21 30 29-18 40L0 171Zm152 106 49-20 33 18v66l-48-5-25-23ZM0 283l41-10 49 24-13 40-77 10Z" />
      <g fill="none" stroke="#9aaecb" strokeOpacity=".21" strokeWidth="2">
        <path d="M-15 58 39 78l43-10 42-33 69 6 45-19M-20 161l74-29 38 13 43-20 22-60 53-6 35 11M-7 206l53-11 32 8 40-30 48-9 55-37 25-1M-11 232l62-15 39 9 28 26 62-15 28 19 38-1M-18 271l60-12 44 11 25 35 60-18 69 16" />
        <path d="m35-16-6 48L51 68l9 35-10 25-8 46-14 43 17 43-15 45 9 58m60-381L85 31l6 30-8 31 20 34-9 43-26 32 22 25-4 44 14 22-1 60m101-374-15 50-22 32 18 28-6 27-28 33-9 28 12 38-28 36 18 49-2 45m92-350-9 68-30 33 2 42-13 29 14 46 20 17 5 63" />
      </g>
      <g fill="none" stroke="#a6b8d2" strokeOpacity=".13" strokeWidth="5">
        <path d="M-8 188 55 168l45 9 44-39 35-13 61-8m-247 192 72-21 24-39 32-20 49-20 28-40 39-19M111-13l-7 58 32 43 14 46-9 41 19 67 33 49 1 68" />
      </g>
      <path d="M43 255C54 248 66 236 72 221c6-17 1-28 19-35l27-9c12-4 19-12 20-24l3-18c2-12 11-17 21-24l20-16" fill="none" stroke="#020912" strokeWidth="11" strokeLinecap="round" />
      <path d="M43 255C54 248 66 236 72 221c6-17 1-28 19-35l27-9c12-4 19-12 20-24l3-18c2-12 11-17 21-24l20-16" data-route fill="none" stroke="url(#map-route)" strokeWidth="5" strokeLinecap="round" />
      <g stroke="#f5f6f7" strokeWidth="1.5">
        <path fill="#00b37b" d="M43 257c-3-4-9-8-9-14a9 9 0 1 1 18 0c0 6-6 10-9 14Z" />
        <path fill="#fde104" d="M182 97c-3-4-9-8-9-14a9 9 0 1 1 18 0c0 6-6 10-9 14Z" />
      </g>
      <circle cx="43" cy="243" r="2.7" fill="#f5f6f7" />
      <circle cx="182" cy="83" r="2.7" fill="#030406" />
      <g data-car>
        <rect x="101" y="160" width="34" height="34" rx="10" fill="#fde104" />
        <path d={icons.car} transform="translate(106 165)" fill="none" stroke="#030406" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function FloatingCard({ icon, title, text, className }: { icon: 'shield' | 'clock'; title: string; text: string; className: string }) {
  return (
    <div data-float className={`absolute z-10 flex items-center gap-2 rounded-2xl border border-white/10 bg-graphite/90 px-2.5 py-2.5 text-left shadow-[0_12px_30px_#0008] backdrop-blur-md min-[400px]:gap-2.5 min-[400px]:px-3 ${lift} ${className}`}>
      <span className={`grid size-7 shrink-0 place-items-center rounded-lg min-[400px]:size-8 ${icon === 'shield' ? 'bg-emerald/15 text-[#43e3ac]' : 'bg-sun/12 text-sun'}`}>
        <Icon name={icon} className="size-[17px]" />
      </span>
      <div>
        <div className="font-display text-[11px] leading-tight font-bold min-[400px]:text-xs">{title}</div>
        <div className="mt-0.5 text-[9px] leading-tight text-muted min-[400px]:text-[10px]">{text}</div>
      </div>
    </div>
  )
}

function PhoneMockup() {
  return (
    <div role="img" aria-label="Vista de la app: mapa con la ruta del viaje y el conductor en camino. Llega en 3 minutos. Viajes verificados y sin esperas." data-phone-depth className="relative mx-auto mt-10 lg:mt-0 flex h-[440px] w-full max-w-[416px] items-center justify-center">
      <div data-ring aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 size-[440px] -translate-1/2 rounded-full border border-[#01479f]/25" />
      <div data-ring aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 size-[360px] -translate-1/2 rounded-full border border-lime/18" />
      <div data-phone aria-hidden="true" className="h-full w-[250px] shrink-0">
        <div data-tilt="14" className="relative size-full rounded-[42px] border border-white/8 bg-linear-to-br from-[#2a2f38] to-[#0a0c10] p-[7px] shadow-[0_24px_54px_#000c,0_12px_70px_#00b37b20]">
          <div className="relative size-full overflow-hidden rounded-[35px] bg-[#070b14]">
            <MapArtwork />
            <div className="absolute top-2.5 left-1/2 h-[17px] w-[76px] -translate-x-1/2 rounded-full bg-[#03060d] ring-1 ring-white/5" />
            <div className="absolute inset-x-2.5 bottom-4 rounded-[22px] border border-white/8 bg-[#0d1015]/95 p-3.5 text-left shadow-xl">
              <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-[.15em] text-muted"><span className="size-1.5 rounded-full bg-emerald" />EN CAMINO</div>
              <div data-eta className="mt-1 font-display text-[15px] font-bold">Llega en 3 min</div>
              <div className="mt-2.5 flex items-center gap-2 border-t border-white/8 pt-2.5">
                <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[image:var(--brand)] text-white"><Icon name="user" className="size-4" /></div>
                <div className="min-w-0 flex-1 text-[10px] leading-tight font-semibold">Conductor<div className="mt-1 text-[9px] font-medium text-muted"><span className="text-sun">★</span> 4.9 · TLV-123</div></div>
                <span data-eta-badge className="grid min-w-7 place-items-center rounded-lg bg-sun px-1.5 py-1 font-display text-xs font-bold text-night">3'</span>
              </div>
            </div>
            <div className="absolute bottom-1.5 left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full bg-white/35" />
          </div>
        </div>
      </div>
      <FloatingCard icon="shield" title="100% seguro" text="Viajes verificados" className="top-[61px] -left-2 min-[400px]:left-0" />
      <FloatingCard icon="clock" title="Al instante" text="Sin esperas" className="top-[198px] -right-2 min-[400px]:right-0" />
    </div>
  )
}

function SectionHeading({ id, label, children }: { id: string; label: string; children: string }) {
  return (
    <div className="mb-6 lg:mb-10">
      <p data-reveal className={kicker}>{label}</p>
      <h2 id={id} data-title className="mt-2 max-w-[360px] font-display text-[27px] leading-[1.17] font-bold tracking-[-.035em] text-balance lg:max-w-[560px] lg:text-[42px] 2xl:max-w-[760px] 2xl:text-[56px]"><Words text={children} /></h2>
    </div>
  )
}

function Marquee() {
  return (
    <div aria-hidden="true" className="-mx-6 overflow-hidden border-y border-white/8 py-4 min-[400px]:-mx-8 lg:mx-[calc(50%-50vw)] lg:py-6">
      <div data-marquee className="flex w-max">
        {Array.from({ length: 4 }, (_, copy) => (
          <div key={copy} className="flex shrink-0">
            {benefits.map(({ title }, index) => (
              <span key={title} className={`flex items-center font-display text-[22px] lg:text-[32px] 2xl:text-[44px] min-[2200px]:text-[60px] leading-none font-extrabold whitespace-nowrap italic ${index % 2 ? 'text-sun' : ''}`}>
                {title}<span className="mx-5 size-1.5 rounded-full bg-emerald" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function IconTile({ icon }: { icon: IconName }) {
  return <span className="grid size-[42px] shrink-0 place-items-center rounded-[13px] bg-[image:var(--brand)] text-white ring-1 ring-white/10 ring-inset"><Icon name={icon} /></span>
}

function Quote({ text }: { text: string }) {
  const ref = useRef<HTMLQuoteElement>(null)
  useQuoteMotion(ref, text)
  return <blockquote key={text} ref={ref} className="mt-6 border-l-[3px] border-sun pl-4 font-display text-[22px] 2xl:text-[28px] leading-snug font-bold tracking-[-.015em] italic"><Words mask={false} text={`“${text}”`} /></blockquote>
}

function StoreButtons({ reveal = false }: { reveal?: boolean }) {
  return (
    <>
      {stores.map(({ icon, label, name, href, primary }) => (
        <a key={name} data-reveal={reveal || undefined} data-magnetic href={href} {...external} className={`group relative overflow-hidden flex min-h-[72px] items-center rounded-[18px] border-[1.5px] px-5 py-3.5 ${lift} ${primary ? 'border-transparent bg-sun text-night shadow-[0_8px_25px_#fde10425]' : 'border-transparent bg-[linear-gradient(#0d1015,#0d1015),var(--brand)] [background-clip:padding-box,border-box] [background-origin:border-box] text-paper'}`}>
          <span className="flex flex-1 items-center gap-3.5">
            <Icon name={icon} className={`size-7 shrink-0 ${primary ? 'text-night' : 'text-sun'}`} />
            <span className="flex-1">
              <span className="block text-[10px] leading-tight font-bold tracking-[.16em] uppercase">{label}</span>
              <span className="mt-0.5 block font-display text-lg leading-tight font-bold">{name}</span>
            </span>
            <Icon name="arrow" className="size-6 shrink-0 transition-[translate] duration-300 group-hover:translate-x-1" />
          </span>
          <span aria-hidden="true" className="shine" />
        </a>
      ))}
    </>
  )
}

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  useMotion(root)
  const leader = useLeader()
  const contacts = [
    { icon: 'phone', label: formatPhone(leader.telefono), href: `https://wa.me/${leader.telefono}` },
    { icon: 'mail', label: leader.correo, href: `mailto:${leader.correo}` },
  ] as const

  return (
    <div ref={root} className="relative isolate mx-auto w-full max-w-[480px] overflow-clip bg-night lg:max-w-none">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,transparent_0px,transparent_46px,#ffffff05_46px,#ffffff05_47px)]">
        <div data-glow className="absolute -top-[120px] -left-[140px] size-[340px] rounded-full bg-[#01479f]/45 blur-[90px] lg:size-[620px] lg:blur-[140px]" />
        <div data-glow className="absolute top-[47%] -right-[155px] size-[300px] rounded-full bg-emerald/28 blur-[90px] lg:size-[520px] lg:blur-[140px]" />
        <div data-glow className="absolute bottom-[-35px] left-[-135px] size-[280px] rounded-full bg-sun/12 blur-[90px] lg:size-[480px] lg:blur-[140px]" />
      </div>

      <div data-curtain aria-hidden="true" className="fixed inset-0 z-50 hidden place-content-center justify-items-center gap-7 bg-night px-10">
        <img data-curtain-logo src={brandLogo} alt="" width={1350} height={340} className="h-auto w-full max-w-[300px]" />
        <div data-curtain-line className="h-[3px] w-[120px] origin-left rounded-full bg-[image:var(--brand)]" />
      </div>
      <div data-progress aria-hidden="true" className="fixed inset-x-0 top-0 z-40 h-[3px] origin-left scale-x-0 bg-[image:var(--brand)]" />
      <div data-cursor aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-50 size-9 rounded-full border border-sun/70 opacity-0" />

      <main className={`space-y-14 lg:space-y-28 ${gutters}`}>
        <section aria-labelledby="hero-title" className="pt-[46px] text-center lg:grid lg:min-h-[680px] 2xl:min-h-[820px] lg:grid-cols-2 lg:items-center lg:gap-12 lg:pt-10 lg:text-left">
          <div>
            <Brand />
            <div data-hero-ui className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-sun/35 bg-sun/6 px-4 py-2 text-[11px] font-bold tracking-[.225em] text-sun uppercase">
              <span className="size-1.5 shrink-0 rounded-full bg-sun shadow-[0_0_12px_#fde104]" /> Ya disponible en Ibagué
            </div>
            <h1 id="hero-title" data-hero-title className="mt-5 font-display text-[clamp(35px,9vw,40px)] leading-[1.08] font-extrabold tracking-[-1px] lg:text-[54px] xl:text-[72px] 2xl:text-[96px]">
              <Words text="Tu ciudad," /><br />
              <em className="text-sun"><Words text="a un toque" /></em> <Words text="de" /><br />
              <Words text="distancia." className="bg-[image:var(--brand)] bg-clip-text text-transparent" />
            </h1>
            <p data-hero-ui className="mx-auto mt-4 max-w-[380px] text-[15px] leading-[1.7] text-muted lg:mx-0 lg:mt-6 lg:max-w-[480px] lg:text-lg 2xl:max-w-[620px] 2xl:text-[22px]">Pide tu viaje en segundos, sigue a tu conductor en tiempo real y llega a donde quieras con seguridad y comodidad.</p>
            {/* En PC las descargas van en el inicio; en móvil tienen su propia sección */}
            <div data-hero-ui className="mt-8 hidden max-w-[300px] gap-3 lg:grid xl:max-w-[520px] xl:grid-cols-2 2xl:max-w-[640px]"><StoreButtons /></div>
          </div>
          <div className="lg:scale-105 xl:scale-125 2xl:scale-150"><PhoneMockup /></div>
        </section>

        <Marquee />

        <section aria-labelledby="download-title" className="lg:hidden">
          <div className="mb-5 text-center">
            <h2 id="download-title" data-title className="font-display text-2xl leading-tight font-bold tracking-[-.03em]"><Words text="Descarga TeLlevo gratis" /></h2>
            <p data-reveal className="mt-2 text-[13px] font-medium text-muted">Disponible para Android y iPhone</p>
          </div>
          <div className="grid gap-3">
            <StoreButtons reveal />
          </div>
        </section>

        <section aria-labelledby="benefits-title">
          <SectionHeading id="benefits-title" label="¿Por qué TeLlevo?">Movilidad pensada para ti</SectionHeading>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {benefits.map(({ icon, title, text }) => (
              <li key={title} data-reveal data-tilt className={`${panel} p-3.5 min-[400px]:p-4 lg:p-6`}>
                <IconTile icon={icon} />
                <h3 className="mt-3 font-display text-[15px] leading-tight font-bold lg:mt-5 lg:text-lg 2xl:text-[22px]">{title}</h3>
                <p className="mt-1.5 text-sm 2xl:text-base leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="platform-title">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
            <SectionHeading id="platform-title" label="Tecnología TeLlevo">Todo lo que hace nuestra plataforma</SectionHeading>
            <div data-reveal className={`relative overflow-hidden flex items-center gap-3.5 rounded-[22px] bg-sun p-4 text-night shadow-[0_8px_28px_#fde10418] min-[400px]:p-5 lg:mb-10 lg:max-w-[440px] 2xl:max-w-[560px] ${lift}`}>
              <span className="grid size-11 shrink-0 place-items-center rounded-[13px] border border-night/15 bg-night/5"><Icon name="shield" className="size-6" /></span>
              <p className="font-display text-[15px] leading-snug font-bold">Plataforma habilitada con Resolución del Ministerio de Transporte</p>
            </div>
          </div>
          {platform.map(({ name, items }) => (
            <div key={name} className="mt-7 lg:mt-10">
              <h3 data-reveal className={`${kicker} mb-3 flex items-center gap-3 after:h-px after:flex-1 after:bg-lime/20`}>{name}</h3>
              <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
                {items.map((item) => (
                  <li key={item.title} data-reveal data-tilt className={`${panel} p-3.5 min-[400px]:p-4 lg:p-5 ${'extra' in item ? 'col-span-2 lg:col-span-1' : ''}`}>
                    <div className="flex gap-2">
                      <IconTile icon={item.icon} />
                      {'extra' in item && item.extra.map((icon) => <IconTile key={icon} icon={icon} />)}
                    </div>
                    <h4 className="mt-2.5 font-display text-sm lg:mt-4 lg:text-base 2xl:text-lg leading-snug font-bold [overflow-wrap:anywhere]">{item.title}</h4>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="steps-title">
          <SectionHeading id="steps-title" label="Así de fácil">Pide tu viaje en 3 pasos</SectionHeading>
          <ol data-steps className="relative space-y-5 lg:grid lg:grid-cols-3 lg:gap-10 lg:space-y-0">
            <li data-steps-line aria-hidden="true" role="presentation" className="absolute top-5 bottom-8 left-[21px] w-[2px] origin-top bg-linear-to-b from-sun/75 to-sun/5 lg:hidden" />
            <li aria-hidden="true" role="presentation" className="absolute inset-x-0 top-[21px] hidden h-[2px] bg-linear-to-r from-sun/75 to-sun/5 lg:block" />
            {steps.map(({ title, text }, index) => (
              <li key={title} data-step className="relative flex items-start gap-4 lg:flex-col">
                <span data-step-number className="grid size-11 shrink-0 place-items-center rounded-full bg-sun font-display text-lg font-extrabold text-night">{index + 1}</span>
                <div data-step-text className="pt-0.5">
                  <h3 className="font-display text-base font-bold lg:text-xl">{title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted lg:mt-1.5 lg:text-base">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="leader-title" className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          <div data-photo-box>
            <div data-photo className="overflow-hidden rounded-[24px] border-2 border-transparent bg-[image:var(--brand)] [background-origin:border-box]">
              <div className="overflow-hidden rounded-[22px]"><img src={leaderPhoto} alt={`${leader.nombre}, ${leader.cargo} de TeLlevo`} width={1402} height={1122} loading="lazy" className="h-auto w-full" /></div>
            </div>
          </div>
          <div>
            <div data-reveal className="mt-5 text-center lg:mt-0 lg:text-left">
              <p className={`${kicker} text-[10px]`}>Quién lidera</p>
              <h2 id="leader-title" className="mt-2 font-display text-[clamp(24px,6.5vw,28px)] lg:text-[40px] 2xl:text-[54px] leading-tight font-extrabold tracking-[-.035em] text-balance [overflow-wrap:anywhere]">{leader.nombre}</h2>
              <p className="mt-2 text-[11px] leading-relaxed font-bold tracking-[.10em] text-balance text-sun uppercase">{leader.cargo}</p>
            </div>
            <Quote text={leader.frase} />
            <p data-reveal className="mt-4 text-[12.5px] leading-[1.65] text-muted lg:text-[15px] 2xl:text-lg">Administradora Financiera, Magíster en Finanzas y Riesgos Bancarios, con cerca de 20 años de experiencia en el sector financiero. Líder estratégica, apasionada por la innovación y el emprendimiento, comprometida con transformar la movilidad urbana mediante soluciones inteligentes, seguras y eficientes.</p>
            <ul className="mt-5 space-y-2">
              {contacts.map(({ icon, label, href }) => (
                <li key={icon} data-reveal>
                  <a href={href} {...external} className={`flex min-h-[46px] items-center gap-2.5 rounded-[14px] border border-white/8 bg-white/4 px-3 py-2 text-sm font-semibold ${lift}`}>
                    <Icon name={icon} className="size-[18px] shrink-0 text-sun" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="social-title">
          <h2 id="social-title" data-reveal className="mb-4 text-center text-[11px] leading-relaxed font-bold tracking-[.13em] text-muted uppercase">Síguenos · WhatsApp 314 224 1002</h2>
          <ul className="grid grid-cols-4 gap-2.5 lg:mx-auto lg:max-w-[560px] lg:gap-4">
            {socials.map(({ icon, name, href }) => (
              <li key={name} data-reveal>
                <a href={href} {...external} aria-label={name} className={`grid h-14 place-items-center rounded-2xl border ${lift} ${icon === 'whatsapp' ? 'border-transparent bg-sun text-night' : 'border-white/10 bg-[#10141b] text-sun'}`}>
                  <Icon name={icon} className="size-6" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={`mt-14 pb-9 text-center lg:mt-24 ${gutters}`}>
        <div data-footer-line aria-hidden="true" className="mx-auto mb-4 h-[3px] w-[90px] rounded-full bg-[image:var(--brand)]" />
        <p className="text-[11px] leading-relaxed font-bold tracking-[2.5px] text-muted uppercase"><span className="text-sun">TeLlevo</span> · Movilidad Inteligente</p>
        <a href="https://drakiontech.com/es/inicio/" {...external} className="mt-5 inline-flex min-h-11 items-center justify-center gap-2.5 px-3 text-[10px] font-medium tracking-[.06em] text-muted opacity-60 transition-opacity duration-300 hover:opacity-100">
          Hecho por
          <img src={drakionLogo} alt="Drakion Tech" width={392} height={94} className="h-[18px] w-auto" />
        </a>
      </footer>
    </div>
  )
}
