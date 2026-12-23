import { maxWaveCount } from '../constants'

function trimWave(container: HTMLDivElement) {
  while (container.childElementCount > maxWaveCount) {
    container.firstElementChild?.remove()
  }
}

export default trimWave
