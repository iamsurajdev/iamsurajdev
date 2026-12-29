// Redraws everything in assets/ and refreshes the Medium list in README.md.
// No dependencies.
//
//   GITHUB_TOKEN=$(gh auth token) node scripts/update.mjs

import { readFile, writeFile } from 'node:fs/promises'
import { drawPlanet, getPlanet } from './planet.mjs'
import { drawSky } from './sky.mjs'
import { drawSystem } from './system.mjs'
import { themes } from './theme.mjs'

const USER = 'iamsurajdev'
const POSTS = 4
const root = new URL('../', import.meta.url)

const save = (name, draw) => Promise.all(Object.entries(themes).map(([mode, theme]) =>
  writeFile(new URL(`assets/${name}-${mode}.svg`, root), draw(theme))))

async function getDays() {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    signal: AbortSignal.timeout(20_000),
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) { contributionsCollection { contributionCalendar {
          weeks { contributionDays { date contributionCount } }
        } } }
      }`,
      variables: { login: USER },
    }),
  })
  const body = await res.json()
  const weeks = body.data?.user?.contributionsCollection.contributionCalendar.weeks
  if (!weeks) throw new Error(`GitHub API ${res.status}: ${JSON.stringify(body.errors ?? body)}`)
  return weeks.flatMap((week) => week.contributionDays)
}

async function getPosts() {
  const res = await fetch(`https://medium.com/feed/@${USER}`, { signal: AbortSignal.timeout(20_000) })
  if (!res.ok) throw new Error(`Medium answered ${res.status}`)
  const items = (await res.text()).split('<item>').slice(1, POSTS + 1)
  if (!items.length) throw new Error('Medium feed is empty')
  return items.map((item) => {
    const title = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/s)?.[1].trim()
    const link = item.match(/<link>(https:\/\/[^<?\s]+)/)?.[1]
    if (!title || !link) throw new Error('Medium feed changed shape')
    return `- [${title.replace(/[[\]<>\\]/g, '\\$&')}](${link})`
  }).join('\n')
}

async function updatePosts() {
  const file = new URL('README.md', root)
  const readme = await readFile(file, 'utf8')
  const block = /(<!-- posts:start -->\n)[\s\S]*?(\n<!-- posts:end -->)/
  if (!block.test(readme)) throw new Error('README is missing the posts markers')
  const posts = await getPosts()
  await writeFile(file, readme.replace(block, (_, start, end) => start + posts + end))
}

const jobs = {
  sky: async () => { const days = await getDays(); await save('sky', (t) => drawSky(days, t)) },
  planet: async () => { const planet = await getPlanet(); await save('planet', (t) => drawPlanet(planet, t)) },
  system: () => save('system', drawSystem),
  posts: updatePosts,
}

// One source being down shouldn't stop the rest: its old version stays on the page.
const results = await Promise.allSettled(Object.values(jobs).map((job) => job()))
results.forEach((r, i) => {
  if (r.status === 'rejected') console.warn(`${Object.keys(jobs)[i]} not refreshed: ${r.reason.message}`)
})
if (results.every((r) => r.status === 'rejected')) process.exitCode = 1
