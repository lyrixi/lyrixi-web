import React, { useRef, forwardRef, useImperativeHandle } from 'react'

import { Button as AntButton, theme } from 'antd'
import type { ButtonProps as AntButtonProps } from 'antd'

import type { ButtonProps, ButtonRef } from './../types'
import getStyle, { mapAntColor } from './getStyle'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { DOMUtil } from 'lyrixi-web'
测试使用-end */

const Button = forwardRef<ButtonRef, ButtonProps>(
  (
    {
      // Value & Display Value
      id,
      direction = 'horizontal',
      block,
      variant = 'solid',
      color = 'default',
      size,
      square,
      fontSize,
      radius,
      // Status
      disabled,
      // Style
      style,
      className,
      // Elements
      children,
      // Events
      onClick
    },
    ref
  ) => {
    const rootRef = useRef<HTMLButtonElement>(null)
    const { token } = theme.useToken()

    const { size: antdSize, style: mergedStyle } = getStyle({
      color,
      variant,
      size,
      square,
      fontSize,
      radius,
      style,
      token,
      disabled
    })

    useImperativeHandle(ref, () => {
      return {
        get element() {
          return rootRef.current
        }
      }
    })

    return (
      <AntButton
        ref={rootRef}
        id={id}
        block={block}
        disabled={disabled}
        variant={variant}
        color={mapAntColor(color) as AntButtonProps['color']}
        size={antdSize}
        style={mergedStyle}
        className={DOMUtil.classNames(
          'lyrixi-button',
          direction === 'vertical' && 'lyrixi-button-vertical',
          square && 'lyrixi-button-square',
          className
        )}
        onClick={onClick as React.MouseEventHandler<HTMLElement>}
      >
        {children}
      </AntButton>
    )
  }
)

export default Button
