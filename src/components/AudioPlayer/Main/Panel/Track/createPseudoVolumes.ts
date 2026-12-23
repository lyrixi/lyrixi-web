export function createPseudoVolumes(count: number): number[] {
  const list: number[] = []
  for (let index = 0; index < count; index += 1) {
    const wave = Math.sin(index * 0.45) * 0.35 + Math.sin(index * 0.13) * 0.25 + 0.4
    list.push(Math.min(1, Math.max(0.15, wave)))
  }
  return list
}
