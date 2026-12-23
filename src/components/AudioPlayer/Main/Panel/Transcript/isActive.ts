function isActive(currentTime: number | undefined, startTime: number, endTime: number): boolean {
  if (typeof currentTime !== 'number') {
    return false
  }
  return currentTime >= startTime && currentTime < endTime
}

export default isActive
