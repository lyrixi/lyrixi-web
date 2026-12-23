import type { AudioComponents } from './types/Audio.modules.types'
import _Audio from './Audio'
import validateListStatus from './utils/validateListStatus'
import List from './List'
import Button from './Choose/Button'
import Uploading from './Uploading'

const Audio = _Audio as AudioComponents

Audio.validateListStatus = validateListStatus
Audio.List = List
Audio.Button = Button
Audio.Uploading = Uploading

export default Audio

export * from './types'
