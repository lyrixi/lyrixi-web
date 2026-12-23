import Main from './Main'

import open from './api/open'
import close from './api/close'

import type { AudioRecorderComponents } from './types/AudioRecorder.modules.types'

const AudioRecorder = {} as AudioRecorderComponents

AudioRecorder.Main = Main
AudioRecorder.open = open
AudioRecorder.close = close

export default AudioRecorder

export * from './types'
