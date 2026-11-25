import React, { forwardRef, useRef, useImperativeHandle } from 'react'
import type { CSSProperties } from 'react'

import renderIcon from './../utils/renderIcon'

import type { TabBarItem, TabBarSlideProps, TabBarSlideRef } from '../types'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
import VariablesUtil from './../../../utils/VariablesUtil'
// 内库使用-end

/* 测试使用-start
import { DOMUtil, VariablesUtil } from 'lyrixi-web'
测试使用-end */

const Slide = forwardRef<TabBarSlideRef, TabBarSlideProps>(
  (
    {
      // Value & Display Value
      id,
      value,
      list = [],
      descriptionPlacement,
      // Status
      disabled,
      // Style
      gap,
      size = 'm',
      radius,
      block,
      style,
      className,
      itemStyle,
      itemClassName,
      checkedStyle,
      // Events
      onChange
    },
    ref
  ) => {
    const rootRef = useRef<HTMLDivElement>(null)
    useImperativeHandle(ref, () => {
      return {
        get element() {
          return rootRef.current
        }
      }
    })

    const radiusValue = VariablesUtil.getRadiusValue(radius)

    // 根据value判断此项是否为选中状态
    function getIsChecked(item: TabBarItem) {
      if (item?.id !== undefined && value?.id !== undefined) {
        return item.id === value.id
      }
      return false
    }

    // 内容DOM
    function getGroup() {
      if (!Array.isArray(list)) {
        return null
      }

      // 遍历
      return list.map((item, index) => {
        const { name, description, placeholder } = item
        let checked = getIsChecked(item)
        return (
          <div
            key={index}
            className={DOMUtil.classNames(
              'lyrixi-tabbar-slide-tab',
              item?.disabled ? 'lyrixi-disabled' : '',
              checked ? 'lyrixi-active' : '',
              itemClassName
            )}
            style={{ ...itemStyle, ...(checked ? checkedStyle : {}) }}
            id={typeof item?.id === 'string' ? item.id : undefined}
            data-index={index}
            onClick={(e) => {
              e.stopPropagation()
              onChange?.(item)
            }}
          >
            {renderIcon(item, { checked })}
            {description && descriptionPlacement === 'top' ? (
              <div className="lyrixi-tabbar-slide-tab-description">{description}</div>
            ) : null}
            {name && <div className="lyrixi-tabbar-slide-tab-name">{name}</div>}
            {!name && placeholder ? (
              <div className="lyrixi-tabbar-tabs-tab-placeholder">{placeholder}</div>
            ) : null}
            {description && descriptionPlacement !== 'top' ? (
              <div className="lyrixi-tabbar-slide-tab-description">{description}</div>
            ) : null}
            {typeof item.contentRender === 'function' ? item.contentRender({ checked }) : null}
          </div>
        )
      })
    }

    return (
      <div
        id={id}
        style={
          {
            gap,
            ...(radiusValue !== undefined ? { '--lyrixi-tabbar-slide-radius': radiusValue } : {}),
            ...style
          } as CSSProperties
        }
        className={DOMUtil.classNames(
          'lyrixi-tabbar-slide',
          `lyrixi-size-${size}`,
          block ? 'lyrixi-block' : '',
          disabled ? 'lyrixi-disabled' : '',
          className
        )}
        ref={rootRef}
      >
        {getGroup()}
      </div>
    )
  }
)
export default Slide
