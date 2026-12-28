import type { CSSProperties, ReactNode } from 'react'

import type { SelectItem, SelectListProps } from './Select.common.types'
import type { SelectMainRef } from './Select.Main.types'

// 内库使用-start
import type { ModalFooterBarModalProps, ModalProps, ModalRef } from '../../Modal'
// 内库使用-end

export interface SelectModalRef extends ModalRef, SelectMainRef {}

export interface SelectModalProps extends SelectListProps {
  // Value & Display Value
  id?: string
  // Status
  open?: boolean
  maskClosable?: boolean
  safeArea?: boolean
  cancelVisible?: boolean
  // Style
  modalStyle?: CSSProperties
  modalClassName?: string
  maskStyle?: CSSProperties
  maskClassName?: string
  // Elements
  portal?: ModalProps['portal']
  referenceElement?: ModalFooterBarModalProps['referenceElement']
  cancel?: ReactNode
  headerRender?: (options: {
    open: boolean
    value?: SelectItem | SelectItem[] | null
    list?: SelectItem[]
  }) => ReactNode
  // Events
  onOk?: (value: SelectItem | SelectItem[] | null) => unknown
  onClose?: () => void
}
