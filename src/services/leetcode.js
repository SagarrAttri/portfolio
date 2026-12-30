export const LEETCODE_PROFILE_URL = 'https://leetcode.com/u/sagar_attri/'

const API_URL = 'https://leetcode-stats.tashif.codes/sagar_attri/heatmap'
const CACHE_KEY = 'leetcode-heatmap:sagar_attri:v1'
export const REFRESH_MS = 60 * 60 * 1000
const TIMEOUT_MS = 12000
const DAY_MS = 86400000

let inFlight = null

// LeetCode buckets days in UTC, so all date maths here is UTC too.
const toTime = (date) => Date.parse(`${date}T00:00:00Z`)
const toKey = (time) => new Date(time).toISOString().slice(0, 10)

function parseDays(json) {
  const list = json?.dailyContributions ?? json?.data?.dailyContributions
  if (json?.status === 'error' || !Array.isArray(list)) {
    throw new Error('Unexpected response from the LeetCode API')
  }
  return list
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d?.date) && Number.isFinite(d.count))
    .map((d) => ({
      date: d.date,
      count: d.count,
      level: Number.isFinite(d.level) ? Math.min(4, Math.max(0, d.level)) : Math.min(4, d.count),
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY))
    return Array.isArray(cached?.days) ? cached : null
  } catch {
    return null
  }
}

async function request() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(API_URL, { signal: controller.signal })
    if (!res.ok) throw new Error(`LeetCode API responded with ${res.status}`)
    const entry = { days: parseDays(await res.json()), fetchedAt: Date.now() }
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(entry))
    } catch {
      // Storage can be full or disabled; the data is still usable.
    }
    return entry
  } finally {
    clearTimeout(timer)
  }
}

/** Returns cached data while it is fresh, otherwise makes one shared request. */
export function getActivity({ force = false } = {}) {
  const cached = readCache()
  if (!force && cached && Date.now() - cached.fetchedAt < REFRESH_MS) {
    return Promise.resolve(cached)
  }
  inFlight ??= request().finally(() => {
    inFlight = null
  })
  return inFlight
}

/** Turns the daily list into calendar weeks (Sunday first) and stats. */
export function buildCalendar(days, now = Date.now()) {
  const today = toKey(now)
  const past = days.filter((d) => d.date <= today)
  if (!past.length) return null

  const byDate = new Map(past.map((d) => [d.date, d]))
  const end = toTime(past[past.length - 1].date)
  const from = new Date(end)
  from.setUTCFullYear(from.getUTCFullYear() - 1)
  const start = from.getTime() + DAY_MS

  let total = 0
  let activeDays = 0
  const cells = []
  for (let t = start - new Date(start).getUTCDay() * DAY_MS; t <= end; t += DAY_MS) {
    const date = toKey(t)
    if (t < start) {
      cells.push({ date, hidden: true })
      continue
    }
    const day = byDate.get(date) ?? { date, count: 0, level: 0 }
    total += day.count
    if (day.count > 0) activeDays += 1
    cells.push(day)
  }

  const weeks = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))

  // Streaks use the whole history, not only the visible year.
  let maxStreak = 0
  let run = 0
  let previousRun = 0
  for (let t = toTime(past[0].date); t <= end; t += DAY_MS) {
    previousRun = run
    run = byDate.get(toKey(t))?.count > 0 ? run + 1 : 0
    maxStreak = Math.max(maxStreak, run)
  }
  // A streak stays alive until a whole day has been missed.
  const gap = (toTime(today) - end) / DAY_MS
  let currentStreak = 0
  if (gap === 0) currentStreak = run || previousRun
  else if (gap === 1) currentStreak = run

  return { weeks, total, activeDays, currentStreak, maxStreak, lastDate: toKey(end) }
}