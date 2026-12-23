import React, { type MouseEvent } from 'react'

import type { ListChangeAction, ListItemProps } from './../types'

// 内库使用-start
import Input from '../../Input'
import DOMUtil from './../../../utils/DOMUtil'
import Checkbox from './../../Checkbox'
import Icon from './../../Icon'
// 内库使用-end

/* 测试使用-start
import { DOMUtil,Checkbox } from 'lyrixi-web'
测试使用-end */

const Item = ({
  // Value & Display Value
  id,
  _raw,
  checked,

  // Status
  disabled,
  checkable,

  // Style
  style,
  className,
  layout,
  align,
  divider,
  titleStyle,
  descriptionStyle,

  // Elements
  leftRender,
  rightRender,
  iconUrl,
  iconSvg,
  iconRender,
  imageUrl,
  imageSvg,
  imageRender,
  imageFit,
  avatarUrl,
  avatarSvg,
  avatarRender,
  avatarFit,
  title,
  description,
  note,
  content,
  actionRender,
  arrowVisible,
  checkboxVariant,
  checkboxPlacement,

  // Events
  onChange,
  ...props
}: ListItemProps) => {
  function handleClick(
    e: MouseEvent<HTMLDivElement> | undefined,
    options: { action: ListChangeAction }
  ) {
    e?.stopPropagation()
    if (disabled) return
    const { action } = options
    const currentItem = { ...(_raw || {}), checked: !checked }
    onChange?.(currentItem, { action, currentItem })
  }

  // 获取checkbox
  function renderCheckbox() {
    if (!checkable) return null

    return (
      <Checkbox
        variant={checkboxVariant}
        checked={checked}
        onChange={() => {
          handleClick(undefined, { action: 'checkbox' })
        }}
      />
    )
  }

  // 获取note
  function renderNote() {
    return <div className="lyrixi-list-item-meta-note">{note}</div>
  }

  function renderIcon() {
    if (typeof iconRender === 'function') {
      return (
        <div
          className="lyrixi-list-item-meta-icon"
          onClick={(e) => handleClick(e, { action: 'icon' })}
        >
          {iconRender({ ...(_raw || {}), checked })}
        </div>
      )
    }
    if (iconSvg) {
      return (
        <div
          className="lyrixi-list-item-meta-icon"
          onClick={(e) => handleClick(e, { action: 'icon' })}
        >
          <Icon svg={iconSvg} size="xs" />
        </div>
      )
    }
    if (iconUrl && typeof iconUrl === 'string') {
      return (
        <div
          className="lyrixi-list-item-meta-icon"
          onClick={(e) => handleClick(e, { action: 'icon' })}
        >
          <img
            alt=""
            src={iconUrl}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.parentElement?.classList.add('lyrixi-error')
            }}
            onLoad={(e) => {
              const target = e.target as HTMLImageElement
              target.parentElement?.classList.add('lyrixi-success')
            }}
            className="lyrixi-icon"
          />
        </div>
      )
    }
    return null
  }

  // 渲染图片
  function renderImage() {
    if (typeof imageRender === 'function') {
      return (
        <div
          className="lyrixi-list-item-meta-image"
          onClick={(e) => handleClick(e, { action: 'image' })}
        >
          {imageRender({ ...(_raw || {}), checked })}
        </div>
      )
    }
    if (imageSvg) {
      return (
        <div
          className="lyrixi-list-item-meta-image"
          onClick={(e) => handleClick(e, { action: 'image' })}
        >
          <Icon svg={imageSvg} color="quaternary" size="l" />
        </div>
      )
    }
    if (imageUrl && typeof imageUrl === 'string') {
      return (
        <div
          className={DOMUtil.classNames('lyrixi-list-item-meta-image', 'lyrixi-bg-image-default')}
          onClick={(e) => handleClick(e, { action: 'image' })}
        >
          <img
            alt=""
            src={imageUrl}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.parentElement?.classList.add('lyrixi-error')
            }}
            onLoad={(e) => {
              const target = e.target as HTMLImageElement
              target.parentElement?.classList.add('lyrixi-success')
            }}
            className={DOMUtil.classNames(
              'lyrixi-image',
              imageFit === 'cover' ? 'lyrixi-image-cover' : ''
            )}
          />
        </div>
      )
    }
    return null
  }

  // 渲染头像
  function renderAvatar() {
    if (typeof avatarRender === 'function') {
      return (
        <div
          className="lyrixi-list-item-meta-avatar"
          onClick={(e) => handleClick(e, { action: 'avatar' })}
        >
          {avatarRender({ ...(_raw || {}), checked })}
        </div>
      )
    }
    if (avatarSvg) {
      return (
        <div
          className="lyrixi-list-item-meta-avatar"
          onClick={(e) => handleClick(e, { action: 'avatar' })}
        >
          <Icon svg={avatarSvg} color="quaternary" size="m" />
        </div>
      )
    }
    if (avatarUrl && typeof avatarUrl === 'string') {
      return (
        <div
          className={DOMUtil.classNames('lyrixi-list-item-meta-avatar', 'lyrixi-bg-avatar-default')}
          onClick={(e) => handleClick(e, { action: 'avatar' })}
        >
          {avatarUrl !== 'default' && (
            <img
              alt=""
              src={avatarUrl}
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.parentElement?.classList.add('lyrixi-error')
              }}
              onLoad={(e) => {
                const target = e.target as HTMLImageElement
                target.parentElement?.classList.add('lyrixi-success')
              }}
              className={DOMUtil.classNames(
                'lyrixi-avatar',
                avatarFit === 'cover' ? 'lyrixi-image-cover' : ''
              )}
            />
          )}
        </div>
      )
    }
    return null
  }

  // 获取action
  function renderAction() {
    if (typeof actionRender === 'function') {
      return actionRender({ ...(_raw || {}), checked })
    }

    return null
  }

  // 获取item节点
  function renderItem() {
    return (
      <div
        {...props}
        id={id}
        style={style}
        className={DOMUtil.classNames(
          'lyrixi-list-item',
          className,
          divider !== undefined ? 'lyrixi-border-none' : '',
          disabled ? 'lyrixi-disabled' : '',
          checked ? 'lyrixi-checked' : '',
          layout ? `lyrixi-${layout}` : ''
        )}
        onClick={(e) => {
          handleClick(e, { action: 'item' })
        }}
      >
        {/* Left Checkbox */}
        {checkboxPlacement !== 'right' && renderCheckbox()}

        {/* Left */}
        {leftRender && leftRender?.({ ...(_raw || {}), checked })}

        {/* Main */}
        <div className="lyrixi-list-item-main">
          {/* Meta */}
          <div
            className={DOMUtil.classNames(
              'lyrixi-list-item-meta',
              align ? `lyrixi-flex-align-flex-${align}` : ''
            )}
          >
            {renderIcon()}

            {renderImage()}

            {renderAvatar()}

            <div className="lyrixi-list-item-meta-content">
              <div className="lyrixi-list-item-meta-title" style={titleStyle}>
                {title}
              </div>
              {description && (
                <div className="lyrixi-list-item-meta-description" style={descriptionStyle}>
                  {description}
                </div>
              )}
            </div>

            {renderNote()}
          </div>

          {/* Content */}
          {content && <div className="lyrixi-list-item-content">{content}</div>}

          {/* Action */}
          {actionRender && <div className="lyrixi-list-item-action">{renderAction()}</div>}
        </div>

        {/* Right */}
        {rightRender && rightRender?.({ ...(_raw || {}), checked })}

        {/* Right Checkbox */}
        {checkboxPlacement === 'right' && renderCheckbox()}

        {/* Right Arrow */}
        {arrowVisible && <Input.IconRightArrow />}
      </div>
    )
  }

  return (
    <>
      {renderItem()}
      {divider ? divider : null}
    </>
  )
}

export default Item
