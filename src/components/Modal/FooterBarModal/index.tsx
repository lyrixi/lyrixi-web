import React, { forwardRef, type MouseEvent } from 'react'
import DropdownModal from '../DropdownModal'

import type { ModalFooterBarModalProps, ModalFooterBarModalRef } from '../types'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
import LocaleUtil from './../../../utils/LocaleUtil'
import FooterBar from './../../FooterBar'
// 内库使用-end

/* 测试使用-start
import { DOMUtil, LocaleUtil, FooterBar } from 'lyrixi-web'
测试使用-end */

const locale = LocaleUtil.locale

// FooterBarModal
const FooterBarModal = forwardRef<ModalFooterBarModalRef, ModalFooterBarModalProps>(
  (
    {
      // Value & Display Value
      id,
      // Status
      open,
      maskClosable,
      okVisible,
      cancelVisible = true,

      // Style
      safeArea,
      offset,
      left,
      right,
      footerBarStyle,
      footerBarClassName,
      modalStyle,
      modalClassName,
      maskStyle,
      maskClassName,

      // Elements
      portal,
      referenceElement,
      ok,
      cancel,
      children,

      // Events
      onCancel,
      onOk,
      onClose
    },
    ref
  ) => {
    function handleCancelClick(e: MouseEvent<HTMLDivElement>) {
      e.stopPropagation()

      onCancel?.()
      onClose?.()
    }

    async function handleOkClick(e: MouseEvent<HTMLDivElement>) {
      e.stopPropagation()
      if (onOk) {
        const goOn = await onOk()
        if (goOn === false) return
      }
      onClose?.()
    }

    function _footerBarRender() {
      if (!cancelVisible && !okVisible) return null

      return (
        <FooterBar
          id={id ? `${id}-footerbar` : undefined}
          style={footerBarStyle}
          className={footerBarClassName}
        >
          {cancelVisible ? (
            <FooterBar.Button
              id={id ? `${id}-cancel` : undefined}
              block
              variant="filled"
              color="default"
              onClick={handleCancelClick}
            >
              {cancel || locale('取消', 'lyrixi_625fb26b4b3340f7872b411f401e754c')}
            </FooterBar.Button>
          ) : null}
          {okVisible ? (
            <FooterBar.Button
              id={id ? `${id}-ok` : undefined}
              block
              variant="solid"
              color="primary"
              onClick={handleOkClick}
            >
              {ok || locale('确定', 'lyrixi_38cf16f2204ffab8a6e0187070558721')}
            </FooterBar.Button>
          ) : null}
        </FooterBar>
      )
    }

    return (
      <DropdownModal
        id={id}
        ref={ref}
        safeArea={safeArea}
        portal={portal}
        open={open}
        offset={offset}
        left={left}
        right={right}
        referenceElement={referenceElement}
        // Style
        maskClosable={maskClosable}
        maskClassName={DOMUtil.classNames('lyrixi-mask-footerbar', maskClassName)}
        maskStyle={maskStyle}
        modalClassName={DOMUtil.classNames('lyrixi-modal-footerbar', modalClassName)}
        modalStyle={modalStyle}
        // Events
        onClose={onClose}
      >
        {children}
        {_footerBarRender()}
      </DropdownModal>
    )
  }
)
export default FooterBarModal
