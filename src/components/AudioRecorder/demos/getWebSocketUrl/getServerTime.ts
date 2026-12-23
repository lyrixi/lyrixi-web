import config from './config'

async function getServerTime(): Promise<number> {
  try {
    const response = await fetch(`https://${config.host}/server_time`)
    if (!response.ok) {
      return Math.round(Date.now() / 1000)
    }
    const text = await response.text()
    const serverTime = Number.parseInt(text, 10)
    if (Number.isNaN(serverTime)) {
      return Math.round(Date.now() / 1000)
    }
    return serverTime
  } catch {
    return Math.round(Date.now() / 1000)
  }
}

export default getServerTime
