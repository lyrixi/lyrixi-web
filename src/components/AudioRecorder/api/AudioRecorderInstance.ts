import type { RefObject } from 'react'

import type { AudioRecorderMainRef } from '../types'

// 内库使用-start
import type { Root } from '../../../utils/ReactDOMClientCompat'
// 内库使用-end

export type AudioRecorderInstance = {
  root: Root | null
  rootElement: HTMLDivElement | null
  mainRef: RefObject<AudioRecorderMainRef | null> | null
  onClose: (() => void) | null
}

const audioRecorderInstance: AudioRecorderInstance = {
  root: null,
  rootElement: null,
  mainRef: null,
  onClose: null
}

export default audioRecorderInstance
