// 纠正错误的时间
function correctSeekTime(seekTime: number, duration: number) {
  if (seekTime < 0) return 0
  if (seekTime > duration) return duration
  return seekTime
}

export default correctSeekTime
