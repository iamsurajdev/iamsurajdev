export const themes = {
  dark: {
    bg: '#080b12', ink: '#e6ebf4', dim: '#7f8a9c', line: '#222a38', land: '#2f3a4d',
    amber: '#ffb454', blue: '#6cb8ff', red: '#ff6b5e', green: '#6fd6a8',
    sky: ['#04060d', '#0a1122', '#1d2233', '#4a3a35'], water: ['#1c1c26', '#05070d'], bridge: '#020308',
    trails: ['#ffffff', '#cfe0ff', '#a9c8ff', '#fff0d2', '#ffcf9c'],
  },
  light: {
    bg: '#f7f5ef', ink: '#1a2130', dim: '#667085', line: '#dcd7ca', land: '#c3beb0',
    amber: '#b8620b', blue: '#1c67a8', red: '#c0392b', green: '#1f7a55',
    sky: ['#f7f5ef', '#f5f0e5', '#f3e6d2', '#efd3b0'], water: ['#e6d6bf', '#f3eee2'], bridge: '#1a2130',
    trails: ['#1a2130', '#34435f', '#1c4f80', '#6a5a45', '#a4541c'],
  },
}

export const mono = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'

export const n = (x) => Number(x.toFixed(1))

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export const stops = (colours) => colours.map((c, i) => `<stop offset="${n(i / (colours.length - 1) * 100)}%" stop-color="${c}"/>`).join('')

// Same text, same number from 0 to 1, so redraws don't shuffle anything.
export function hash(text) {
  let h = 2166136261
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  h = Math.imul(h ^ (h >>> 15), 2246822507)
  return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32
}

export const svg = (w, h, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<title>${escape(title)}</title>
<defs><clipPath id="frame"><rect width="${w}" height="${h}" rx="10"/></clipPath></defs>
<g clip-path="url(#frame)">
${body}
</g>
</svg>
`
