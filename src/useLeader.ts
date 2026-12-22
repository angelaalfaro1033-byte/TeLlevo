import { useEffect, useState } from 'react'

/** Hoja de Google publicada en la web. En TSV cada fila es una línea y cada celda va separada por tabulación. */
const SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSNtm7o4s0Yi1-iMKP3YCbP67hqSpSqJvrpgSXBzSF6iV0NJRiBGWhQSryxcjNt84EY-v4-sSe6Xbj5/pub?gid=0&single=true&output=tsv'
const REFRESH_MS = 60_000

/** Se muestran mientras carga la hoja y siempre que un dato falte o no sea válido. */
const defaults = {
  nombre: 'Ledi Johana Echeverry Prada',
  cargo: 'CEO · Gerente General / Representante Legal',
  frase: 'Liderazgo, visión financiera e innovación al servicio de la movilidad.',
  telefono: '573208848655',
  correo: 'tellevomovilidadinteligente@gmail.com',
}

type Leader = typeof defaults
type Field = keyof Leader

const clean: Record<Field, (value: string) => string> = {
  nombre: (value) => value,
  cargo: (value) => value,
  frase: (value) => value.replace(/^["“”«]+|["“”»]+$/g, '').trim(),
  telefono: (value) => {
    const digits = value.replace(/\D/g, '')
    if (/[a-z]/i.test(value) || digits.length < 10 || digits.length > 15) return ''
    return digits.length === 10 ? `57${digits}` : digits
  },
  correo: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : ''),
}

/** "Teléfono:" y "telefono" son el mismo campo. */
function toField(cell = ''): Field | undefined {
  const key = cell.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase()
  return Object.hasOwn(defaults, key) ? (key as Field) : undefined
}

/** Acepta los campos en la primera columna (Campo | Valor) o como títulos de la primera fila. */
function parse(tsv: string): Leader {
  const rows = tsv.split(/\r?\n/).map((line) => line.split('\t').map((cell) => cell.trim()))
  const horizontal = rows[0].filter((cell) => toField(cell)).length > 1
  const pairs = horizontal ? rows[0].map((cell, i) => [cell, rows[1]?.[i]]) : rows
  const leader = { ...defaults }
  for (const [name, value] of pairs) {
    const field = toField(name)
    // Las celdas con error de fórmula llegan como "#ERROR!", "#NAME?"...
    if (field && value && !value.startsWith('#')) leader[field] = clean[field](value) || defaults[field]
  }
  return leader
}

/** Datos de quien lidera, leídos de la hoja al abrir, cada minuto y al volver a la pestaña. */
export default function useLeader() {
  const [leader, setLeader] = useState<Leader>(defaults)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const load = async () => {
      if (document.hidden) return
      try {
        const response = await fetch(SHEET_URL, { signal, cache: 'no-store' })
        // Si la hoja deja de estar publicada, Google responde con una página HTML
        if (!response.ok || !response.headers.get('content-type')?.startsWith('text/tab-separated-values')) return
        const next = parse(await response.text())
        setLeader((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next))
      } catch {
        // Sin conexión: se conservan los últimos datos
      }
    }
    load()
    const timer = setInterval(load, REFRESH_MS)
    document.addEventListener('visibilitychange', load, { signal })
    return () => {
      controller.abort()
      clearInterval(timer)
    }
  }, [])

  return leader
}

/** 573208848655 → +57 320 884 8655 */
export function formatPhone(digits: string) {
  return `+${digits.replace(/^57(\d{3})(\d{3})(\d{4})$/, '57 $1 $2 $3')}`
}
