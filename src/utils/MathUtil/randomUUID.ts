const randomUUID = () => {
  // 1. 优先使用原生安全 API
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  // 2. 次选：使用 crypto.getRandomValues（支持非 HTTPS 及更老浏览器）
  let d = new Date().getTime()
  let uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    let r = (d + Math.random() * 16) % 16 | 0
    d = Math.floor(d / 16)
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16) // eslint-disable-line
  })
  return uuid
}

export default randomUUID
