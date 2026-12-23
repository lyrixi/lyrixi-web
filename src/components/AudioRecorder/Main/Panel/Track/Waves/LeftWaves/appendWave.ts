import volumeToHeight from './volumeToHeight'
import trimWave from './trimWave'

function appendWave(container: HTMLDivElement, volume?: number) {
  const waveElement = document.createElement('div')
  waveElement.className = 'lyrixi-audiorecorder-panel-wave'
  if (volume) {
    waveElement.style.height = `${volumeToHeight(volume)}px`
  }
  container.appendChild(waveElement)
  // 裁剪多余的波形
  trimWave(container)
}

export default appendWave
