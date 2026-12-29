// A year of contributions as a long exposure of the sky, looking north from Kolkata.
import { hash, mono, n, stops, svg } from './theme.mjs'

const W = 900
const H = 440
const WATER = 372
const DECK = 357
const POLE = [450, 212]
const SWEEP = 70 // every star turns by the same angle in one exposure

function trails(days, t) {
  const all = days.flatMap(({ date, contributionCount }) =>
    Array.from({ length: contributionCount }, (_, i) => `${date}#${i}`))
  const gap = 495 / Math.max(all.length, 1)
  const at = (r, deg) => {
    const a = deg * Math.PI / 180
    return `${n(POLE[0] + r * Math.cos(a))} ${n(POLE[1] - r * Math.sin(a))}`
  }
  return all.map((id, i) => {
    const r = n(9 + i * gap)
    const from = hash(id + 'a') * 360
    const colour = t.trails[Math.floor(hash(id + 'c') * t.trails.length)]
    const width = n(0.5 + hash(id + 'w') ** 3 * 1.5)
    const opacity = n(0.4 + hash(id + 'o') * 0.6)
    return `<path pathLength="1" d="M${at(r, from)}A${r} ${r} 0 0 0 ${at(r, from + SWEEP)}" stroke="${colour}" stroke-width="${width}" opacity="${opacity}"/>`
  }).join('\n')
}

// Height of the top chord at x. The towers stand at 300 and 600.
function chord(x) {
  const d = Math.min(Math.abs(x - 300), Math.abs(x - 600))
  const inside = x > 300 && x < 600
  return (inside ? 330 : 350) - (inside ? 62 : 82) * (1 - d / 150) ** 1.5
}

function bridge() {
  const xs = Array.from({ length: 41 }, (_, i) => 150 + i * 15)
  const top = xs.map((x) => `${x} ${n(chord(x))}`).join('L')
  const web = xs.slice(0, -1).map((x, i) => {
    const next = xs[i + 1]
    const brace = i % 2 ? `M${x} ${DECK}L${next} ${n(chord(next))}` : `M${x} ${n(chord(x))}L${next} ${DECK}`
    return `M${x} ${n(chord(x))}V${DECK}${brace}`
  }).join('')
  const towers = [300, 600].map((x) =>
    `<path d="M${x - 4} 260h8l3 ${WATER - 258}h-14z"/>`).join('')
  return `<path d="M${top}" fill="none" stroke-width="3"/><path d="${web}" fill="none" stroke-width=".9"/>${towers}<path d="M0 ${DECK}H${W}" stroke-width="3.5"/>`
}

export function drawSky(days, t) {
  const total = days.reduce((sum, d) => sum + d.contributionCount, 0)
  const month = (d) => new Date(d.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }).toUpperCase()
  return svg(W, H, `${total} GitHub contributions drawn as star trails over Howrah Bridge`, `<style>
.turn{transform-origin:${POLE[0]}px ${POLE[1]}px;animation:turn 480s linear infinite}
.turn path{stroke-dasharray:1 2;animation:expose 5s cubic-bezier(.2,.6,.2,1) backwards}
@keyframes turn{to{transform:rotate(-360deg)}}
@keyframes expose{from{stroke-dashoffset:.985}}
@media (prefers-reduced-motion:reduce){.turn,.turn path{animation:none}}
</style>
<defs>
<linearGradient id="sky" x2="0" y2="1">${stops(t.sky)}</linearGradient>
<linearGradient id="water" x2="0" y2="1">${stops(t.water)}</linearGradient>
<clipPath id="above"><rect width="${W}" height="${WATER}"/></clipPath>
<clipPath id="below"><rect y="${WATER}" width="${W}" height="${H - WATER}"/></clipPath>
</defs>
<rect width="${W}" height="${WATER}" fill="url(#sky)"/>
<g clip-path="url(#above)"><g id="trails" class="turn" fill="none" stroke-linecap="round">
${trails(days, t)}
</g></g>
<g id="bridge" fill="${t.bridge}" stroke="${t.bridge}">${bridge()}</g>
<rect y="${WATER}" width="${W}" height="${H - WATER}" fill="url(#water)"/>
<g clip-path="url(#below)"><use href="#bridge" transform="matrix(1 0 0 -.5 0 ${WATER * 1.5})" opacity=".35"/></g>
<g font-family="${mono}" font-size="11" letter-spacing="1.5" fill="${t.ink}">
<text x="24" y="${H - 16}">KOLKATA 22.57°N 88.36°E</text>
<text x="${W - 24}" y="${H - 16}" text-anchor="end">${total} TRAILS, ${month(days[0])} TO ${month(days.at(-1))}</text>
</g>`)
}
