import type { CSSProperties, ReactNode } from 'react'

import type { ModalDropdownModalProps, ModalDropdownModalRef } from './Modal.DropdownModal.types'

export type ModalFooterBarModalRef = ModalDropdownModalRef

export interface ModalFooterBarModalProps extends ModalDropdownModalProps {
  // Status
  okVisible?: boolean
  cancelVisible?: boolean

  // Style
  footerBarStyle?: CSSProperties
  footerBarClassName?: string

  // Elements
  ok?: ReactNode
  cancel?: ReactNode

  // Events
  onCancel?: () => void
  onOk?: () => boolean | void | Promise<boolean | void>
}
