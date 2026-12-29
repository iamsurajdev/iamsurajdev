// Open natural events (NASA EONET) and the week's M4.5+ earthquakes (USGS) on a dot map.
import land from './land.mjs'
import { escape, mono, n, svg } from './theme.mjs'

const W = 900
const TOP = 44
const H = TOP + 406 + 44
const X = (lon) => n((lon + 180) * 2.5)
const Y = (lat) => n(TOP + (82.5 - lat) * 2.5)

async function json(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`)
  return res.json()
}

export async function getPlanet() {
  const [nasa, usgs] = await Promise.all([
    json('https://eonet.gsfc.nasa.gov/api/v3/events?status=open&days=30'),
    json('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson'),
  ])
  const events = nasa.events.map((e) => ({
    title: e.title,
    kind: e.categories[0]?.id,
    track: e.geometry.filter((g) => g.type === 'Point').map((g) => g.coordinates),
  })).filter((e) => e.track.length)
  const quakes = usgs.features.map((f) => ({
    mag: f.properties.mag, place: f.properties.place, at: f.geometry.coordinates,
  })).sort((a, b) => a.mag - b.mag)
  if (!events.length || !quakes.length) throw new Error('no events came back')
  return { events, quakes, date: new Date() }
}

export function drawPlanet({ events, quakes, date }, t) {
  const dots = land.flatMap((row, r) => [...row].flatMap((cell, c) =>
    cell === '#' ? `M${X(-178.75 + c * 2.5)} ${Y(81.25 - r * 2.5)}h0` : [])).join('')
  const kinds = [
    ['wildfires', 'Wildfires', t.amber],
    ['severeStorms', 'Storms', t.blue],
    ['volcanoes', 'Volcanoes', t.red],
    ['seaLakeIce', 'Sea ice', t.ink],
  ]
  const colour = Object.fromEntries(kinds.map(([id, , c]) => [id, c]))
  const ping = (x, y, c, i) => `<circle class="ping" cx="${x}" cy="${y}" r="16" stroke="${c}" style="animation-delay:${n(-i * 0.7)}s"/>`
  const label = (x, y, text) => {
    const left = x > W - 260
    return `<text x="${left ? x - 12 : x + 12}" y="${y + 4}"${left ? ' text-anchor="end"' : ''} fill="${t.ink}" stroke="${t.bg}" stroke-width="4" paint-order="stroke">${escape(text)}</text>`
  }

  const rings = quakes.map((q) =>
    `<circle cx="${X(q.at[0])}" cy="${Y(q.at[1])}" r="${n(2 + (q.mag - 4.5) * 3.5)}"/>`).join('')
  const marks = events.map((e, i) => {
    const c = colour[e.kind] ?? t.green
    const [x, y] = [X(e.track.at(-1)[0]), Y(e.track.at(-1)[1])]
    if (e.kind !== 'severeStorms') return `<circle cx="${x}" cy="${y}" r="2.6" fill="${c}"/>`
    const path = e.track.map(([lon, lat], j) => {
      const jump = j && Math.abs(lon - e.track[j - 1][0]) > 180
      return `${j && !jump ? 'L' : 'M'}${X(lon)} ${Y(lat)}`
    }).join('')
    return `<path d="${path}" fill="none" stroke="${c}" stroke-width="1.4"/>${ping(x, y, c, i)}<circle cx="${x}" cy="${y}" r="3.4" fill="${c}"/>`
  }).join('\n')

  const big = quakes.at(-1)
  const [bx, by] = [X(big.at[0]), Y(big.at[1])]
  const labels = events.filter((e) => e.kind === 'severeStorms').slice(0, 5)
    .map((e) => label(X(e.track.at(-1)[0]), Y(e.track.at(-1)[1]), e.title))

  const count = (id) => events.filter((e) => e.kind === id).length
  const legend = [
    ...kinds.map(([id, name, c]) => [`${name} ${count(id)}`, `fill="${c}"`]),
    [`Earthquakes M4.5+ ${quakes.length}`, `fill="none" stroke="${t.green}" stroke-width="1.4"`],
  ]
  let lx = 24
  const key = legend.map(([text, style]) => {
    const item = `<circle cx="${lx + 4}" cy="${H - 21}" r="3.6" ${style}/><text x="${lx + 15}" y="${H - 17}" fill="${t.dim}">${text}</text>`
    lx += 15 + text.length * 6.7 + 26
    return item
  }).join('')
  const day = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

  return svg(W, H, `Natural events on Earth, ${day}`, `<style>
.ping{fill:none;transform-box:fill-box;transform-origin:center;animation:ping 3s ease-out infinite}
@keyframes ping{from{transform:scale(.2);opacity:1}to{transform:scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){.ping{animation:none;opacity:.5}}
</style>
<rect width="${W}" height="${H}" fill="${t.bg}"/>
<path d="${dots}" stroke="${t.land}" stroke-width="3" stroke-linecap="round"/>
<g fill="none" stroke="${t.green}" stroke-width="1.1" opacity=".85">${rings}</g>
${ping(bx, by, t.green, 1)}
${marks}
<g font-family="${mono}" font-size="11">
${label(bx, by, `M${big.mag.toFixed(1)} ${big.place.split(", ").at(-1)}`)}
${labels.join('\n')}
<text x="24" y="27" fill="${t.ink}" letter-spacing="1.5">EARTH, ${day.toUpperCase()}</text>
<text x="${W - 24}" y="27" text-anchor="end" fill="${t.dim}">NASA EONET, USGS</text>
${key}
</g>`)
}
