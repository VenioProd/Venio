/** Molette noire ou d'acier : couronne graduée, dents, plaque brossée, puits central. Dessin pur sur un canvas 2D. */

const TAU = Math.PI * 2
const TEETH = 168
type Stop = [number, string]

export interface DialTick {
  /** Angle en radians, 0 en haut. */
  angle: number
  /** Longueur de 0 à 1. */
  length: number
  rgb: [number, number, number]
  /** Intensité de 0 à 1. */
  glow: number
}
export interface DialWord {
  angle: number
  text: string
  active: boolean
}

const BRUSHED: Stop[] = [
  [0, '#454b54'],
  [0.07, '#23272d'],
  [0.13, '#8d96a2'],
  [0.18, '#2a2f36'],
  [0.28, '#3a4048'],
  [0.38, '#16191d'],
  [0.46, '#4a515b'],
  [0.52, '#22262b'],
  [0.6, '#1a1d21'],
  [0.64, '#9aa4b1'],
  [0.7, '#2b3037'],
  [0.8, '#3b4149'],
  [0.88, '#15181c'],
  [0.95, '#363c44'],
  [1, '#454b54'],
]
/** Acier clair du thème Platine. */
const STEEL: Stop[] = [
  [0, '#e9ecef'],
  [0.07, '#c2c7cd'],
  [0.13, '#f9fafb'],
  [0.19, '#aab0b7'],
  [0.27, '#d6dade'],
  [0.36, '#9097a0'],
  [0.44, '#e8ebee'],
  [0.5, '#c9ced3'],
  [0.57, '#a0a7af'],
  [0.63, '#ffffff'],
  [0.7, '#b1b7be'],
  [0.79, '#d9dde1'],
  [0.87, '#8f969f'],
  [0.94, '#d3d7dc'],
  [1, '#e9ecef'],
]
const STEEL_RIM: Stop[] = [
  [0, '#ffffff'],
  [0.15, '#dfe3e7'],
  [0.3, '#b7bdc4'],
  [0.5, '#8c939b'],
  [0.62, '#eef0f2'],
  [0.8, '#c6cbd1'],
  [1, '#ffffff'],
]
const STEEL_WELL_RIM: Stop[] = [
  [0, '#7d848c'],
  [0.3, '#c9ced3'],
  [0.5, '#ffffff'],
  [0.75, '#aab0b7'],
  [1, '#7d848c'],
]
const RIM: Stop[] = [
  [0, '#59616c'],
  [0.12, '#cfd8e4'],
  [0.2, '#3a4048'],
  [0.5, '#14171a'],
  [0.62, '#8b95a3'],
  [0.72, '#22262b'],
  [1, '#59616c'],
]
const WELL_RIM: Stop[] = [
  [0, '#0c0e11'],
  [0.4, '#8d98a6'],
  [0.55, '#e6eef8'],
  [0.7, '#50575f'],
  [1, '#0c0e11'],
]
const POINTER: Stop[] = [
  [0, '#36d6ff'],
  [0.35, '#5b6cff'],
  [0.68, '#e04bd0'],
  [1, '#ffb057'],
]

function seeded(seed: number) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

function conic(c: CanvasRenderingContext2D, stops: Stop[]) {
  const gradient = c.createConicGradient(-Math.PI / 2, 0, 0)
  for (const [at, color] of stops) gradient.addColorStop(at, color)
  return gradient
}

function ring(c: CanvasRenderingContext2D, outer: number, inner: number, fill: string | CanvasGradient) {
  c.beginPath()
  c.arc(0, 0, outer, 0, TAU)
  c.arc(0, 0, inner, 0, TAU, true)
  c.fillStyle = fill
  c.fill()
}

const plates = new Map<string, HTMLCanvasElement>()

/** Plaque brossée, calculée une fois par taille et par métal. */
function plate(R: number, steel: boolean): HTMLCanvasElement {
  const key = `${Math.round(R)}${steel}`
  const known = plates.get(key)
  if (known) return known
  const size = Math.ceil(R * 2)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')
  if (!c) return canvas
  c.translate(R, R)
  const outer = R * 0.735
  const inner = R * 0.43
  ring(c, outer, inner, conic(c, steel ? STEEL : BRUSHED))
  c.beginPath()
  c.arc(0, 0, outer, 0, TAU)
  c.arc(0, 0, inner, 0, TAU, true)
  c.clip('evenodd')
  const random = seeded(77)
  for (let i = 0; i < 900; i++) {
    const radius = inner + (outer - inner) * random()
    const start = random() * TAU
    c.beginPath()
    c.arc(0, 0, radius, start, start + 0.3 + random() * 1.6)
    c.lineWidth = 0.5 + random() * 0.9
    const light = steel ? 0.2 : 0.05
    const dark = steel ? 0.1 : 0.28
    c.strokeStyle = random() > 0.5 ? `rgba(255,255,255,${light * random()})` : `rgba(0,0,0,${dark * random()})`
    c.stroke()
  }
  const shade = c.createRadialGradient(0, 0, inner, 0, 0, outer)
  shade.addColorStop(0, 'rgba(0,0,0,.34)')
  shade.addColorStop(0.06, 'rgba(0,0,0,0)')
  shade.addColorStop(0.93, 'rgba(0,0,0,0)')
  shade.addColorStop(1, 'rgba(0,0,0,.3)')
  c.fillStyle = shade
  c.fillRect(-R, -R, size, size)
  // Quelques tailles seulement coexistent ; au-delà, on repart de zéro.
  if (plates.size > 6) plates.clear()
  plates.set(key, canvas)
  return canvas
}

function drawTicks(c: CanvasRenderingContext2D, R: number, rotation: number, step: number, ticks: DialTick[]) {
  const base = R * 0.795
  for (let angle = 0, i = 0; angle < TAU - 1e-6; angle += step, i++) {
    const major = i % 5 === 0
    const length = R * (major ? 0.06 : 0.04)
    c.save()
    c.rotate(angle + rotation)
    c.fillStyle = major ? 'rgba(200,216,236,.5)' : 'rgba(170,190,215,.24)'
    c.fillRect(-R * 0.0022, -base - length, R * 0.0044, length)
    c.restore()
  }
  c.globalCompositeOperation = 'lighter'
  for (const tick of ticks) {
    const width = R * 0.0085
    const height = R * 0.135 * tick.length
    const color = `rgb(${tick.rgb.join(',')})`
    c.save()
    c.rotate(tick.angle + rotation)
    c.shadowColor = color
    c.shadowBlur = R * 0.05
    c.fillStyle = color
    c.globalAlpha = tick.glow
    c.beginPath()
    c.roundRect(-width / 2, -base - height, width, height, width / 2)
    c.fill()
    c.shadowBlur = R * 0.015
    c.fillStyle = 'rgba(255,255,255,.55)'
    c.beginPath()
    c.roundRect(-width / 4, -base - height + 1, width / 2, Math.max(1, height - 2), width / 4)
    c.fill()
    c.restore()
  }
  c.globalCompositeOperation = 'source-over'
}

function drawTeeth(c: CanvasRenderingContext2D, R: number, rotation: number, ticks: DialTick[], steel: boolean) {
  const outer = R * 0.785
  const inner = R * 0.738
  ring(c, outer + R * 0.006, inner, steel ? '#4a4f56' : '#0a0c0f')
  for (let i = 0; i < TEETH; i++) {
    const angle = (i / TEETH) * TAU + rotation
    const light =
      Math.pow(Math.max(0, Math.cos(angle + 0.75)), 1.5) * 0.75 +
      Math.pow(Math.max(0, Math.cos(angle - 2.5)), 6) * 0.9 +
      0.22
    const value = Math.min(1, light * (steel ? 1 : 0.55))
    const color = steel
      ? [95 + value * 160, 100 + value * 155, 108 + value * 147]
      : [30 + value * 190, 34 + value * 194, 40 + value * 202]
    for (const tick of ticks) {
      const distance = Math.abs(((((tick.angle + rotation - angle + Math.PI * 3) % TAU) + TAU) % TAU) - Math.PI)
      if (distance >= 0.09 || tick.glow <= 0.4) continue
      const mix = (1 - distance / 0.09) * 0.5
      for (let k = 0; k < 3; k++) color[k]! += (tick.rgb[k]! - color[k]!) * mix
    }
    const width = TAU / TEETH
    c.fillStyle = `rgb(${color.map(Math.floor).join(',')})`
    c.beginPath()
    c.arc(0, 0, outer, angle - Math.PI / 2 + width * 0.14, angle - Math.PI / 2 + width * 0.74)
    c.arc(0, 0, inner, angle - Math.PI / 2 + width * 0.8, angle - Math.PI / 2 + width * 0.08, true)
    c.fill()
  }
}

function drawWords(
  c: CanvasRenderingContext2D,
  R: number,
  { rotation, words, steel = false, wordSize = 0.062 }: DialScene,
) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (const word of words) {
    c.save()
    c.rotate(word.angle + rotation)
    c.translate(0, -R * 0.625)
    c.font = `${word.active ? 700 : 560} ${R * wordSize}px "Mona Sans", sans-serif`
    // Gravure : l'arête éclairée est en bas sur l'acier, en haut sur le noir.
    c.fillStyle = steel ? 'rgba(255,255,255,.95)' : 'rgba(0,0,0,.8)'
    c.fillText(word.text, 0, R * (steel ? 0.004 : -0.004))
    if (steel) c.fillStyle = word.active ? '#000' : '#2a3038'
    else c.fillStyle = word.active ? '#fff' : '#c4ccd6'
    c.fillText(word.text, 0, 0)
    c.restore()
  }
}

function drawPointer(c: CanvasRenderingContext2D, R: number) {
  const width = R * 0.03
  const height = R * 0.105
  c.save()
  c.translate(0, -R * 0.9)
  const fill = c.createLinearGradient(0, -height / 2, 0, height / 2)
  for (const [at, color] of POINTER) fill.addColorStop(at, color)
  c.shadowColor = 'rgba(110,130,255,.9)'
  c.shadowBlur = R * 0.05
  c.fillStyle = fill
  c.beginPath()
  c.moveTo(-width / 2, -height / 2 + width / 2)
  c.arc(0, -height / 2 + width / 2, width / 2, Math.PI, 0)
  c.lineTo(width / 2, height * 0.22)
  c.lineTo(0, height / 2)
  c.lineTo(-width / 2, height * 0.22)
  c.fill()
  c.shadowBlur = 0
  c.fillStyle = 'rgba(255,255,255,.55)'
  c.fillRect(-width * 0.22, -height * 0.42, width * 0.14, height * 0.6)
  c.restore()
}

export interface DialScene {
  rotation: number
  step: number
  ticks: DialTick[]
  words: DialWord[]
  steel?: boolean
  /** Corps des mots gravés, en part du rayon. */
  wordSize?: number
}

/** Dessine la molette sur tout le canvas, à la définition de l'écran. */
export function drawDial(canvas: HTMLCanvasElement, scene: DialScene) {
  const side = canvas.clientWidth
  const c = canvas.getContext('2d')
  if (!c || !side) return
  const pixels = Math.round(side * Math.min(2, Math.max(1.5, window.devicePixelRatio || 1)))
  if (canvas.width !== pixels) canvas.width = canvas.height = pixels
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.clearRect(0, 0, pixels, pixels)
  c.translate(pixels / 2, pixels / 2)
  const R = pixels * 0.46
  const { rotation, step, ticks, steel = false } = scene

  c.save()
  c.shadowColor = steel ? 'rgba(40,48,60,.42)' : 'rgba(0,0,0,.6)'
  c.shadowBlur = R * 0.1
  c.shadowOffsetY = R * 0.04
  c.beginPath()
  c.arc(0, 0, R * 0.992, 0, TAU)
  c.fillStyle = '#777'
  c.fill()
  c.restore()
  ring(c, R, R * 0.94, conic(c, steel ? STEEL_RIM : RIM))
  const crown = c.createRadialGradient(0, 0, R * 0.72, 0, 0, R * 0.965)
  crown.addColorStop(0, '#000')
  crown.addColorStop(0.55, '#0b0e13')
  crown.addColorStop(0.93, '#161a21')
  crown.addColorStop(1, '#000')
  ring(c, R * 0.965, R * 0.72, crown)

  drawTicks(c, R, rotation, step, ticks)
  drawTeeth(c, R, rotation, ticks, steel)
  const face = plate(R, steel)
  c.drawImage(face, -R, -R, face.width, face.height)
  c.lineWidth = R * 0.004
  c.strokeStyle = steel ? 'rgba(255,255,255,.9)' : 'rgba(210,225,245,.35)'
  c.beginPath()
  c.arc(0, 0, R * 0.733, 0, TAU)
  c.stroke()
  drawWords(c, R, scene)

  const well = R * 0.43
  ring(c, well + R * 0.018, well - R * 0.004, conic(c, steel ? STEEL_WELL_RIM : WELL_RIM))
  const depth = c.createRadialGradient(-well * 0.2, -well * 0.45, well * 0.1, 0, 0, well)
  depth.addColorStop(0, '#222831')
  depth.addColorStop(0.55, '#0b0d11')
  depth.addColorStop(1, '#000')
  c.beginPath()
  c.arc(0, 0, well, 0, TAU)
  c.fillStyle = depth
  c.fill()
  drawPointer(c, R)
}
