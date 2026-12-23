// 向下取整到整秒刻度（毫秒）
function floorTick(duration: number) {
  return Math.floor(duration / 1000) * 1000
}

export default floorTick
