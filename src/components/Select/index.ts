import Combo from './Combo'
import Modal from './Modal'
import Main from './Main'

import type { SelectComponents } from './types/Select.modules.types'

const Select = {} as SelectComponents

Select.Combo = Combo
Select.Modal = Modal
Select.Main = Main

export default Select

export * from './types'
