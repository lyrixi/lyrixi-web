import Main from './Main'

import open from './api/open'
import close from './api/close'

import type { AudioPlayerComponents } from './types/AudioPlayer.modules.types'

const AudioPlayer = {} as AudioPlayerComponents

AudioPlayer.Main = Main
AudioPlayer.open = open
AudioPlayer.close = close

export default AudioPlayer

export * from './types'
