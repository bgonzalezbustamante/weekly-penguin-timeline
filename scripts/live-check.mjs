import process from 'node:process'

// Fails when the live page is down or its timeline has failed closed.
const url = process.argv[2] ?? 'https://timeline.bgonzalezbustamante.com/'
const ATTEMPTS = 3
const RETRY_DELAY_MS = 15_000
const TIMEOUT_MS = 20_000

async function findProblem() {
  const response = await fetch(url, {
    headers: { 'cache-control': 'no-cache' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

  if (response.status !== 200) return `HTTP status ${response.status}`

  const html = await response.text()

  if (html.includes('class="data-error"')) {
    return 'the timeline has failed closed ("Live timeline unavailable")'
  }

  const dayCards = html.match(/<li class="day-card/g)?.length ?? 0
  return dayCards === 7 ? null : `expected 7 day cards, found ${dayCards}`
}

let problem = null

for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
  problem = await findProblem().catch((error) => `request failed: ${error}`)

  if (!problem) {
    console.log(`${url} is healthy: 7 day cards and no data error.`)
    break
  }

  console.warn(`Attempt ${attempt}/${ATTEMPTS}: ${problem}`)

  if (attempt < ATTEMPTS) {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
  }
}

if (problem) {
  console.error(`${url} is not healthy: ${problem}.`)
  process.exitCode = 1
}
