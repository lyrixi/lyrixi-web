import React, { Fragment, forwardRef, useRef, useImperativeHandle, type CSSProperties } from 'react'

import { Space } from 'antd'

import Button from '../Button'
import type { ButtonGroupProps, ButtonGroupRef } from './../types'

// 内库使用-start
import VariablesUtil from './../../../utils/VariablesUtil'
import DOMUtil from './../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { VariablesUtil, DOMUtil } from 'lyrixi-web'
测试使用-end */

// Button-Group
const ButtonGroup = forwardRef<ButtonGroupRef, ButtonGroupProps>(
  (
    {
      // Value & Display Value
      id,
      list,
      separator = true,
      block = false,
      variant = 'outlined',
      color,
      size = 'm',
      radius = 'm',
      // Style
      className,
      style
    },
    ref
  ) => {
    const rootRef = useRef<HTMLDivElement>(null)

    const radiusValue = VariablesUtil.getRadiusValue(radius)

    useImperativeHandle(ref, () => {
      return {
        get element() {
          return rootRef.current
        }
      }
    })

    if (!Array.isArray(list) || list.length === 0) {
      return null
    }

    return (
      <div
        id={id}
        ref={rootRef}
        style={
          {
            ...style,
            ...(radiusValue ? { ['--lyrixi-button-group-radius' as string]: radiusValue } : null),
            width: block ? '100%' : style?.width
          } as CSSProperties
        }
        className={DOMUtil.classNames(
          'lyrixi-button-group',
          block && 'lyrixi-button-group-block',
          className
        )}
      >
        <Space.Compact block={block}>
          {list.map((item, index) => {
            const key = item.id ?? `lyrixi-button-group-item-${index}`
            const isLast = index === list.length - 1

            return (
              <Fragment key={key}>
                <Button
                  id={item.id}
                  variant={variant}
                  color={item.color ?? color}
                  size={size}
                  disabled={item.disabled}
                  style={item.style}
                  className={item.className}
                  onClick={item.onClick}
                >
                  {item.name}
                </Button>
                {separator && !isLast && React.isValidElement(separator) ? separator : null}
              </Fragment>
            )
          })}
        </Space.Compact>
      </div>
    )
  }
)

export default ButtonGroup
