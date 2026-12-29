// The shape of the multi-tenant systems I build: one app, separate schemas, checked and logged.
import { hash, mono, svg } from './theme.mjs'

const W = 900
const H = 390

export function drawSystem(t) {
  const lanes = [
    { name: 'fintech', y: 70, colour: t.amber },
    { name: 'healthcare', y: 140, colour: t.blue },
    { name: 'manufacturing', y: 210, colour: t.green },
  ]
  const wire = ({ y }) => `M190 ${y}C260 ${y} 270 ${105 + y / 4} 340 ${105 + y / 4}H500C590 ${105 + y / 4} 600 ${y} 690 ${y}`
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>`

  const cells = Array.from({ length: 60 }, (_, i) => {
    const on = hash(`cell${i}`) > 0.62
    const c = lanes[Math.floor(hash(`hue${i}`) * 3)].colour
    return `<rect class="${on ? 'on' : ''}" style="animation-delay:${-(i * 7 % 40) / 10}s" x="${351 + i % 10 * 14}" y="${111 + Math.floor(i / 10) * 14}" width="10" height="10" rx="2" fill="${on ? c : t.line}"/>`
  }).join('')

  const log = [
    [0, 'invoice.approve', 'allowed', 'before and after saved'],
    [1, 'patient.read', 'allowed', 'before and after saved'],
    [1, 'patient.export', 'denied', 'role has no permission'],
    [2, 'stock.adjust', 'allowed', 'before and after saved'],
  ].map(([lane, action, result, note], i) => {
    const y = 312 + i * 18
    return `<g class="row" style="animation-delay:${i * 1.2}s"><text x="44" y="${y}" fill="${lanes[lane].colour}">${lanes[lane].name}</text><text x="190" y="${y}" fill="${t.ink}">${action}</text><text x="372" y="${y}" fill="${result === 'denied' ? t.red : t.ink}">${result}</text><text x="500" y="${y}" fill="${t.dim}">${note}</text></g>`
  }).join('\n')

  return svg(W, H, 'Requests from three tenants pass one permission check, land in separate Postgres schemas and are written to an audit log', `<style>
.packet{stroke-dasharray:.1 99.9;animation:flow 5s linear infinite}
.on{animation:blink 4s ease-in-out infinite}
.row{animation:row 9.6s ease-out infinite}
@keyframes flow{from{stroke-dashoffset:0}to{stroke-dashoffset:-100}}
@keyframes blink{50%{opacity:.3}}
@keyframes row{0%{opacity:.25}4%,60%{opacity:1}100%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.packet,.on,.row{animation:none}}
</style>
<rect width="${W}" height="${H}" fill="${t.bg}"/>
<g font-family="${mono}" font-size="12">
<g fill="${t.dim}" font-size="11"><text x="30" y="30">Tenants</text><text x="340" y="30">One permission check</text><text x="690" y="30">One schema each</text></g>
${lanes.map((l) => `<path d="${wire(l)}" fill="none" stroke="${t.line}" stroke-width="1.5"/>`).join('')}
${lanes.map((l, i) => [0, 1, 2].map((k) => `<path class="packet" pathLength="100" style="animation-delay:${-(k * 1.67 + i * 0.6).toFixed(2)}s" d="${wire(l)}" fill="none" stroke="${l.colour}" stroke-width="6" stroke-linecap="round"/>`).join('')).join('\n')}
${lanes.map((l) => `${box(30, l.y - 20, 160, 40)}<circle cx="48" cy="${l.y}" r="3.5" fill="${l.colour}"/><text x="62" y="${l.y + 4}" fill="${t.ink}">${l.name}</text>`).join('')}
${box(340, 60, 160, 160)}<text x="351" y="84" fill="${t.ink}">150+ permissions</text><text x="351" y="100" fill="${t.dim}" font-size="10">roles set per tenant</text>${cells}
${lanes.map((l) => `${box(690, l.y - 20, 180, 40)}<path d="M704 ${l.y - 7}v14c0 5 18 5 18 0v-14c0 -5 -18 -5 -18 0c0 5 18 5 18 0" fill="none" stroke="${l.colour}" stroke-width="1.4"/><text x="734" y="${l.y + 4}" fill="${t.ink}">${l.name}.*</text>`).join('')}
<path d="M420 220V264" stroke="${t.line}" stroke-width="1.5" stroke-dasharray="4 4"/>
${box(30, 264, 840, 112)}
<text x="44" y="290" fill="${t.dim}" font-size="11">Audit log</text>
${log}
</g>`)
}
