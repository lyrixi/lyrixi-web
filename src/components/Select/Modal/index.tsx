import React, { useEffect, useState, forwardRef, useRef, useImperativeHandle } from 'react'
import Main from './../Main'

import type { SelectItem, SelectMainRef, SelectModalProps, SelectModalRef } from './../types'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
import FooterBarModal from './../../../components/Modal/FooterBarModal'
import type { ListProps, ListItem } from './../../List'
import type { ModalRef } from './../../Modal'
// 内库使用-end

/* 测试使用-start
import { DOMUtil, Modal } from 'lyrixi-web'
const FooterBarModal = Modal.FooterBarModal
测试使用-end */

const Modal = forwardRef<SelectModalRef, SelectModalProps>(
  (
    {
      // Value & Display Value
      id,
      value,

      // Main
      // Main: Value & Display Value
      list,
      formatViewItem,
      multiple,
      checkable,
      itemLayout,
      checkboxVariant,
      checkboxPlacement,

      // Status
      open,

      // Modal
      // Modal: Status
      maskClosable,
      safeArea,

      // Main: Style
      itemStyle,
      itemClassName,

      // Modal: Style
      modalStyle,
      modalClassName,
      maskStyle,
      maskClassName,

      // Main: Elements
      headerRender,
      itemRender,

      // Modal: Elements
      portal,
      referenceElement,
      cancel,

      // Modal: Status
      cancelVisible,

      // Events
      onOk,
      onChange,
      onClose
    },
    ref
  ) => {
    const [currentValue, setCurrentValue] = useState<SelectItem | SelectItem[] | null | undefined>(
      value
    )
    const modalRef = useRef<ModalRef | null>(null)
    const mainRef = useRef<SelectMainRef | null>(null)

    useEffect(() => {
      if (open) {
        setCurrentValue(value)
      }
    }, [open, value])

    useImperativeHandle(ref, () => {
      return {
        ...(modalRef.current ?? {}),
        ...(mainRef.current ?? {})
      } as SelectModalRef
    })

    async function handleOk() {
      let next: SelectItem | SelectItem[] | null | undefined = currentValue
      if (typeof onOk === 'function') {
        const goOn = await onOk(currentValue ?? null)
        if (goOn === false) return false
        if (
          goOn instanceof Array ||
          (goOn !== null && goOn !== undefined && typeof goOn === 'object' && 'id' in goOn)
        ) {
          next = goOn as SelectItem | SelectItem[] | null
          setCurrentValue(next)
        }
      }
      onChange?.(next ?? null, undefined)
    }

    function handleChange(
      newValue: ListItem | ListItem[] | null,
      options?: { action?: string; currentItem: ListItem }
    ) {
      const nextValue = newValue as SelectItem | SelectItem[] | null
      setCurrentValue(nextValue)
      if (!multiple) {
        onChange?.(
          nextValue,
          options ? { ...options, currentItem: options.currentItem as SelectItem } : undefined
        )
        onClose?.()
      }
    }

    function renderHeader() {
      if (typeof headerRender === 'function') {
        return headerRender({
          open: open ?? false,
          value: value,
          list: list
        })
      }
      return null
    }

    return (
      <FooterBarModal
        id={id}
        ref={modalRef}
        open={open}
        maskClosable={maskClosable}
        safeArea={safeArea}
        modalStyle={modalStyle}
        modalClassName={DOMUtil.classNames(
          'lyrixi-modal-select',
          referenceElement ? 'lyrixi-modal-select-dropdown' : '',
          modalClassName
        )}
        maskStyle={maskStyle}
        maskClassName={maskClassName}
        portal={portal}
        left={referenceElement ? 0 : undefined}
        referenceElement={referenceElement}
        okVisible={multiple}
        cancel={cancel}
        cancelVisible={cancelVisible}
        onOk={handleOk}
        onClose={onClose}
      >
        {renderHeader()}

        <Main
          ref={mainRef}
          multiple={multiple}
          checkable={checkable}
          value={currentValue as ListProps['value']}
          list={list as ListProps['list']}
          formatViewItem={formatViewItem}
          itemRender={itemRender}
          itemStyle={itemStyle}
          itemClassName={itemClassName}
          itemLayout={itemLayout}
          checkboxVariant={checkboxVariant}
          checkboxPlacement={checkboxPlacement}
          onChange={handleChange}
        />
      </FooterBarModal>
    )
  }
)

export default Modal
