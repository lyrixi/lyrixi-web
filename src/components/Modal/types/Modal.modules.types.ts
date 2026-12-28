import getClassNameByAnimation from '../api/getClassNameByAnimation'
import DropdownModal from '../DropdownModal'
import FilterModal from '../FilterModal'
import FooterBarModal from '../FooterBarModal'
import Modal from '../Modal'
import NavBarModal from '../NavBarModal'

export type ModalComponents = typeof Modal & {
  NavBarModal: typeof NavBarModal
  DropdownModal: typeof DropdownModal
  FooterBarModal: typeof FooterBarModal
  FilterModal: typeof FilterModal
  getClassNameByAnimation: typeof getClassNameByAnimation
}
