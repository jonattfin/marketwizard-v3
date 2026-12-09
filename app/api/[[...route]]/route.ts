import { Hono } from 'hono'
import { handle } from '@hono/vercel'
import { unitOfWork } from '@/app/database/unit-of-work'

const app = new Hono().basePath('/api')

app.get('/hello', (c) => {
    return c.json({ message: 'Hello Next.js!' })
})

app.get('/indices', async (c) => {
  return c.json(await unitOfWork.miscRepository.fetchIndicesPerformance())
})

app.get('/top-gainers', async (c) => {
  const countries = c.req.query('countries') ?? '[]'
  const period = c.req.query('period') ?? '1'
  return c.json(await unitOfWork.miscRepository.fetchGainers(
    JSON.parse(countries) as string[],
    period,
  ))
})

app.get('/top-losers', async (c) => {
  const countries = c.req.query('countries') ?? '[]'
  const period = c.req.query('period') ?? '1'
  return c.json(await unitOfWork.miscRepository.fetchLosers(
    JSON.parse(countries) as string[],
    period,
  ))
})

app.get('/top-news', async (c) => {
  const countries = c.req.query('countries') ?? '[]'
  return c.json(await unitOfWork.miscRepository.fetchTopNews(
    JSON.parse(countries) as string[],
  ))
})

app.get('/top-industries', async (c) => {
  const countries = c.req.query('countries') ?? '[]'
  const period = c.req.query('period') ?? '1'
  return c.json(await unitOfWork.miscRepository.fetchTopIndustries(
    JSON.parse(countries) as string[],
    period,
  ))
})

app.get('/worst-industries', async (c) => {
  const countries = c.req.query('countries') ?? '[]'
  const period = c.req.query('period') ?? '1'
  return c.json(await unitOfWork.miscRepository.fetchWorstIndustries(
    JSON.parse(countries) as string[],
    period,
  ))
})

app.get('/sector-performance', async (c) => {
  const countries = c.req.query('countries') ?? '[]'
  return c.json(await unitOfWork.miscRepository.fetchSectorPerformance(
    JSON.parse(countries) as string[],
  ))
})

app.get('/map-performance', async (c) => {
  return c.json(await unitOfWork.miscRepository.fetchMapPerformance())
})

export const GET = handle(app)
export const POST = handle(app)