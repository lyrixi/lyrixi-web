import Combo from './Combo'
import Modal from './Modal'
import Main from './Main'

import type { TransferComponents } from './types/Transfer.modules.types'

const Transfer = {} as TransferComponents

Transfer.Combo = Combo
Transfer.Modal = Modal
Transfer.Main = Main

export default Transfer

export * from './types'
