import Combo from './Combo'
import Modal from './Modal'
import Main from './Main'

import type { SignatureComponents } from './types/Signature.modules.types'

const Signature = {} as SignatureComponents

Signature.Combo = Combo
Signature.Modal = Modal
Signature.Main = Main

export default Signature

export * from './types'
