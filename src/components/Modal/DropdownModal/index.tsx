import React, { forwardRef, useEffect, useRef, useImperativeHandle } from 'react'
import Modal from './../Modal'
import getAnimation from './getAnimation'

import type { ModalDropdownModalProps, ModalDropdownModalRef, ModalRef } from '../types'

// 内库使用-start
import MathUtil from './../../../utils/MathUtil'
import DOMUtil from './../../../utils/DOMUtil'
import updatePositionByReferenceElement from './../../Tooltip/api/updatePositionByReferenceElement'
// 内库使用-end

/* 测试使用-start
import { MathUtil, DOMUtil, Tooltip } from 'lyrixi-web'
测试使用-end */

// DropdownModal
const DropdownModal = forwardRef<ModalDropdownModalRef, ModalDropdownModalProps>(
  (
    {
      // Value & Display Value
      id,
      // Status
      open,
      maskClosable,

      // Style
      safeArea,
      offset,
      left = 0,
      right,
      modalStyle,
      modalClassName,
      maskStyle,
      maskClassName,

      // Elements
      portal,
      referenceElement: externalReferenceElement,
      children,

      // Events
      onClose
    },
    ref
  ) => {
    // 1. props（见上方参数解构）

    // 2. refs
    const modalRef = useRef<ModalRef>(null)

    // 3. state（无）

    // 4. derived values / memo
    const animation = getAnimation(left, right)
    const isSide = animation === 'slideDown' ? false : true

    // 5. internal helpers
    function getReferenceElement() {
      return typeof externalReferenceElement === 'function'
        ? externalReferenceElement()
        : externalReferenceElement
    }

    function updateModalPosition() {
      const modalElement = modalRef?.current?.modalElement
      const referenceElement = getReferenceElement()

      if (!referenceElement || !modalElement) return
      const topUnset = maskStyle?.top === undefined || maskStyle?.top === null
      const bottomUnset = maskStyle?.bottom === undefined || maskStyle?.bottom === null
      if (open && referenceElement && modalElement && topUnset && bottomUnset) {
        const parentEl =
          portal !== null && typeof portal === 'object' && portal instanceof HTMLElement
            ? portal
            : null
        updatePositionByReferenceElement(modalElement, {
          referenceElement: referenceElement,
          parentElement: parentEl,
          animation: animation,
          offset: offset,
          left: maskStyle?.left,
          right: maskStyle?.right
        })
      }

      // 更新宽度: 默认和referenceElement一样宽，可以被modalStyle覆盖
      let modalWidth = modalStyle?.width ? modalStyle?.width : referenceElement.clientWidth
      if (modalWidth) {
        modalElement.style.width = MathUtil.isNumber(modalWidth)
          ? modalWidth + 'px'
          : String(modalWidth)
      }
    }

    // 6. effects
    useEffect(() => {
      updateModalPosition()
      // eslint-disable-next-line
    }, [open])

    // 7. expose / imperative handle
    useImperativeHandle(ref, () => modalRef.current!)

    // 8. event handlers（无）

    // 9. render helpers（无）

    // 10. return
    return (
      <Modal
        id={id}
        ref={modalRef}
        safeArea={safeArea}
        portal={portal}
        open={open}
        animation={animation}
        // Style
        maskClosable={maskClosable}
        maskClassName={DOMUtil.classNames(
          maskClassName,
          isSide ? 'lyrixi-mask-dropdown-side' : 'lyrixi-mask-dropdown-center'
        )}
        maskStyle={{
          ...maskStyle,
          ...(left !== undefined && left !== null ? { left: left } : {}),
          ...(right !== undefined && right !== null ? { right: right } : {})
        }}
        modalStyle={modalStyle}
        modalClassName={DOMUtil.classNames(
          modalClassName,
          isSide ? 'lyrixi-modal-dropdown-side' : 'lyrixi-modal-dropdown-center'
        )}
        // Events
        onClose={onClose}
      >
        {children}
      </Modal>
    )
  }
)
export default DropdownModal
