import type { CSSProperties } from 'react'

import type { ButtonColor } from './types/Button.Color.types'
import type { ButtonSize } from './types/Button.Size.types'

// 内库使用-start
import VariablesUtil from '../../utils/VariablesUtil'
// 内库使用-end

export function mapAntColor(color?: ButtonColor): string | undefined {
  switch (color) {
    case 'primary':
    case 'danger':
    case 'default':
      return color
    case 'info':
      return 'blue'
    case 'warning':
      return 'orange'
    case 'success':
      return 'green'
    case 'secondary':
    case 'tertiary':
    case 'quaternary':
    case undefined:
      return 'default'
    default:
      return 'default'
  }
}

/** antd Button size；以安装包类型为准，常见为 small | middle | large */
export function mapAntSize(
  size?: ButtonSize | string | number
): 'small' | 'middle' | 'large' | undefined {
  if (size === undefined || size === null || size === '') return 'middle'
  if (typeof size === 'number') return undefined // 走 style
  if (size === 'xs' || size === 's') return 'small'
  if (size === 'm' || size === 'default') return 'middle'
  if (size === 'l' || size === 'xl' || size === 'xxl') return 'large'
  // 其它 string：不映射 antd size，走 style
  return undefined
}

export function mapExtraStyle({
  size,
  square,
  fontSize,
  radius,
  style
}: {
  size?: ButtonSize | string | number
  square?: boolean
  fontSize?: string | number
  radius?: string | number
  style?: CSSProperties
}): CSSProperties {
  const next: CSSProperties = { ...style }

  const antdSize = mapAntSize(size)
  if (antdSize === undefined && size !== undefined && size !== '') {
    const dimension =
      typeof size === 'string' && /^\d+(\.\d+)?$/.test(size)
        ? `${size}px`
        : (size as string | number)
    next.height = dimension
    if (square) next.width = dimension
  }

  if (fontSize !== undefined && fontSize !== null && fontSize !== '') {
    const fromToken =
      typeof fontSize === 'string' ? VariablesUtil.getFontSizeValue(fontSize) : undefined
    next.fontSize = (fromToken as string | number | undefined) ?? (fontSize as string | number)
  }

  if (radius !== undefined && radius !== null && radius !== '') {
    const fromToken = typeof radius === 'string' ? VariablesUtil.getRadiusValue(radius) : undefined
    next.borderRadius = (fromToken as string | number | undefined) ?? (radius as string | number)
  }

  if (square && next.width === undefined && next.height !== undefined) {
    next.width = next.height
  }

  return next
}
