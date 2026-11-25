import Combo from './Combo'
import Modal from './Modal'
import Main from './Main'

import type { LocationComponents } from './types/Location.modules.types'

const Location = {} as LocationComponents

Location.Combo = Combo
Location.Modal = Modal
Location.Main = Main

export default Location

export * from './types'
