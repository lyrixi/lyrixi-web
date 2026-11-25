import Combo from './Combo'
import Modal from './Modal'
import Main from './Main'

import type { PickerComponents } from './types/Picker.modules.types'

const Picker = {} as PickerComponents

Picker.Combo = Combo
Picker.Modal = Modal
Picker.Main = Main

export default Picker

export * from './types'
