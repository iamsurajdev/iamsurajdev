<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/sky-dark.svg">
  <img src="./assets/sky-light.svg" width="100%" alt="Star trails circling above Howrah Bridge in Kolkata. Each trail is one of my GitHub contributions from the last year.">
</picture>

<p align="center"><sub>My last year on GitHub as a long exposure over Howrah Bridge. One trail per contribution, oldest at the centre.</sub></p>

# Suraj Biswas

I'm a self-taught engineer from Kolkata. No CS degree. I started coding in 2020 because I had to figure things out myself, and I never stopped.

I spent about four years building production software, mostly multi-tenant SaaS for places where mistakes are expensive. In 2025 I moved closer to the customer. Now I run discovery calls, design the solution, demo it, and answer the questions a client's CTO has been saving up.

## How I build

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/system-dark.svg">
  <img src="./assets/system-light.svg" width="100%" alt="Animated diagram. Requests from fintech, healthcare and manufacturing tenants pass one permission check, land in separate Postgres schemas, and are written to an audit log.">
</picture>

This is the shape of a platform I built that serves around 10,000 people a day: a separate Postgres schema for every tenant, 150+ permissions, and an audit log that forgets nothing. I wrote about [why standard role systems break here](https://medium.com/@iamsurajdev/why-standard-role-systems-break-in-multi-tenant-saas-and-what-we-built-instead-135c24e1ddcd).

## What the planet is up to

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/planet-dark.svg">
  <img src="./assets/planet-light.svg" width="100%" alt="Dot map of the world showing open wildfires, storms, volcanoes and sea ice from NASA, and this week's earthquakes from USGS.">
</picture>

Real events, redrawn every day. It's a small cousin of [EONET Map](https://eonetapp.netlify.app/), where you can click any of them for live weather and air quality ([code](https://github.com/iamsurajdev/eonet-map)).

Next up is [SkyWatch](https://github.com/iamsurajdev/skywatch): every plane and satellite above you right now, and what you can spot tonight. Only the scaffolding is up so far.

## Writing

<!-- posts:start -->
- [Async Job Queues - The Complete Guide for Backend Engineers](https://medium.com/@iamsurajdev/async-job-queues-the-complete-guide-for-backend-engineers-506e66793d9c)
- [Rate Limiting Explained - From Zero to Production](https://medium.com/@iamsurajdev/rate-limiting-explained-from-zero-to-production-5676215cce3e)
- [Why Standard Role Systems Break in Multi-Tenant SaaS and What We Built Instead](https://medium.com/@iamsurajdev/why-standard-role-systems-break-in-multi-tenant-saas-and-what-we-built-instead-135c24e1ddcd)
- [How We Built a Multi-Tenant SaaS Platform for Regulated Fintech Across Two Countries](https://medium.com/@iamsurajdev/how-we-built-a-multi-tenant-saas-platform-for-regulated-fintech-across-two-countries-4d772614f26d)
<!-- posts:end -->

## Tools and shelf

**Work:** TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL, MongoDB, Azure, AWS, LangChain

**Shelf:** *The Psychology of Money*, *Atomic Habits*, *Rework* ([why I like them](https://github.com/iamsurajdev/books-i-love))

## Talk to me

[LinkedIn](https://www.linkedin.com/in/iamsurajdev/) or [Medium](https://medium.com/@iamsurajdev).

<sub>Nothing on this page is a third-party widget. A [few small scripts](./scripts) draw it all as SVG, and a [GitHub Action](./.github/workflows/update.yml) refreshes it every morning. Borrow whatever you like.</sub>
