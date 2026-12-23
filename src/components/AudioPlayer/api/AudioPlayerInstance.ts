// 内库使用-start
import type { Root } from '../../../utils/ReactDOMClientCompat'
// 内库使用-end

export type AudioPlayerInstance = {
  root: Root | null
  rootElement: HTMLDivElement | null
  onClose: (() => void) | null
}

const audioPlayerInstance: AudioPlayerInstance = {
  root: null,
  rootElement: null,
  onClose: null
}

export default audioPlayerInstance
