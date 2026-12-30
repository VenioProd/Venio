/** Molette noire : couronne graduée, dents, plaque brossée, puits central. Dessin pur sur un canvas 2D. */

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

const plates = new Map<number, HTMLCanvasElement>()

/** Plaque brossée, calculée une fois par taille. */
function plate(R: number): HTMLCanvasElement {
  const key = Math.round(R)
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
  ring(c, outer, inner, conic(c, BRUSHED))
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
    c.strokeStyle = random() > 0.5 ? `rgba(255,255,255,${0.05 * random()})` : `rgba(0,0,0,${0.28 * random()})`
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

function drawTeeth(c: CanvasRenderingContext2D, R: number, rotation: number, ticks: DialTick[]) {
  const outer = R * 0.785
  const inner = R * 0.738
  ring(c, outer + R * 0.006, inner, '#0a0c0f')
  for (let i = 0; i < TEETH; i++) {
    const angle = (i / TEETH) * TAU + rotation
    const light =
      Math.pow(Math.max(0, Math.cos(angle + 0.75)), 1.5) * 0.75 +
      Math.pow(Math.max(0, Math.cos(angle - 2.5)), 6) * 0.9 +
      0.22
    const value = Math.min(1, light * 0.55)
    const color = [30 + value * 190, 34 + value * 194, 40 + value * 202]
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

function drawWords(c: CanvasRenderingContext2D, R: number, rotation: number, words: DialWord[]) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (const word of words) {
    c.save()
    c.rotate(word.angle + rotation)
    c.translate(0, -R * 0.625)
    c.font = `${word.active ? 700 : 560} ${R * 0.062}px "Mona Sans", sans-serif`
    c.fillStyle = 'rgba(0,0,0,.8)'
    c.fillText(word.text, 0, -R * 0.004)
    c.fillStyle = word.active ? '#fff' : '#c4ccd6'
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
  const { rotation, step, ticks, words } = scene

  c.save()
  c.shadowColor = 'rgba(0,0,0,.6)'
  c.shadowBlur = R * 0.1
  c.shadowOffsetY = R * 0.04
  c.beginPath()
  c.arc(0, 0, R * 0.992, 0, TAU)
  c.fillStyle = '#777'
  c.fill()
  c.restore()
  ring(c, R, R * 0.94, conic(c, RIM))
  const crown = c.createRadialGradient(0, 0, R * 0.72, 0, 0, R * 0.965)
  crown.addColorStop(0, '#000')
  crown.addColorStop(0.55, '#0b0e13')
  crown.addColorStop(0.93, '#161a21')
  crown.addColorStop(1, '#000')
  ring(c, R * 0.965, R * 0.72, crown)

  drawTicks(c, R, rotation, step, ticks)
  drawTeeth(c, R, rotation, ticks)
  const face = plate(R)
  c.drawImage(face, -R, -R, face.width, face.height)
  c.lineWidth = R * 0.004
  c.strokeStyle = 'rgba(210,225,245,.35)'
  c.beginPath()
  c.arc(0, 0, R * 0.733, 0, TAU)
  c.stroke()
  drawWords(c, R, rotation, words)

  const well = R * 0.43
  ring(c, well + R * 0.018, well - R * 0.004, conic(c, WELL_RIM))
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
