// 时间长度格式化，例如: formatDuration(128400, 'HH:mm:ss') => '03:08:40'
function formatDuration(milliseconds: number = 0, format = 'mm:ss') {
  const totalSeconds = Math.floor(milliseconds / 1000)

  const values = {
    HH: String(Math.floor(totalSeconds / 3600)).padStart(2, '0'),
    mm: String(Math.floor(totalSeconds / 60) % 60).padStart(2, '0'),
    ss: String(totalSeconds % 60).padStart(2, '0'),
    SS: String(Math.floor((milliseconds % 1000) / 10)).padStart(2, '0')
  }

  return format.replace(/HH|mm|ss|SS/g, (token) => values[token as keyof typeof values])
}

export default formatDuration
