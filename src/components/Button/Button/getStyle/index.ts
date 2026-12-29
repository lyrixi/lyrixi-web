import type { CSSProperties } from 'react'

import type { GlobalToken } from 'antd'

import type { ButtonColor } from '../../types/Button.Color.types'
import type { ButtonSize } from '../../types/Button.Size.types'
import type { ButtonVariant } from '../../types/Button.Variant.types'

import type {
  ButtonAntSize,
  ButtonGetStyleParams,
  ButtonGetStyleResult,
  MapAntColorResult
} from './getStyle.types'

// 内库使用-start
import VariablesUtil from './../../../../utils/VariablesUtil'
// 内库使用-end

/* 测试使用-start
import { VariablesUtil } from 'lyrixi-web'
测试使用-end */

type SemanticButtonColor = 'info' | 'warning' | 'success'

function isSemanticButtonColor(color?: ButtonColor): color is SemanticButtonColor {
  return color === 'info' || color === 'warning' || color === 'success'
}

function getSemanticTokenColors(color: SemanticButtonColor, token: GlobalToken) {
  switch (color) {
    case 'info':
      return {
        main: token.colorInfo,
        bg: token.colorInfoBg
      }
    case 'warning':
      return {
        main: token.colorWarning,
        bg: token.colorWarningBg
      }
    case 'success':
      return {
        main: token.colorSuccess,
        bg: token.colorSuccessBg
      }
  }
}

/** primary / danger 走 antd 语义色；info / warning / success 走 default + token 样式 */
export function mapAntColor(color?: ButtonColor): MapAntColorResult {
  switch (color) {
    case 'primary':
    case 'danger':
      return color
    case 'info':
    case 'warning':
    case 'success':
    case 'secondary':
    case 'tertiary':
    case 'quaternary':
    case 'default':
    case undefined:
      return 'default'
    default:
      return 'default'
  }
}

function mapAntSize(size?: ButtonSize | string | number): ButtonAntSize {
  if (size === undefined || size === null || size === '') return 'middle'
  if (typeof size === 'number') return undefined
  if (size === 'xs' || size === 's') return 'small'
  if (size === 'm' || size === 'default') return 'middle'
  if (size === 'l' || size === 'xl' || size === 'xxl') return 'large'
  return undefined
}

function mapSemanticStyle({
  color,
  variant = 'solid',
  token,
  disabled
}: {
  color?: ButtonColor
  variant?: ButtonVariant
  token: GlobalToken
  disabled?: boolean
}): CSSProperties | undefined {
  if (disabled) return undefined
  if (!isSemanticButtonColor(color)) return undefined

  const palette = getSemanticTokenColors(color, token)

  switch (variant) {
    case 'solid':
      return {
        color: token.colorTextLightSolid,
        background: palette.main,
        borderColor: palette.main
      }
    case 'outlined':
    case 'dashed':
      return {
        color: palette.main,
        background: 'transparent',
        borderColor: palette.main
      }
    case 'filled':
      return {
        color: palette.main,
        background: palette.bg,
        borderColor: palette.bg
      }
    case 'text':
      return {
        color: palette.main,
        background: 'transparent',
        borderColor: 'transparent'
      }
    default:
      return {
        color: palette.main,
        background: 'transparent',
        borderColor: palette.main
      }
  }
}

function mapExtraStyle({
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

export default function getStyle({
  color,
  variant,
  size,
  square,
  fontSize,
  radius,
  style,
  token,
  disabled
}: ButtonGetStyleParams): ButtonGetStyleResult {
  const antdSize = mapAntSize(size)
  const semanticStyle = mapSemanticStyle({ color, variant, token, disabled })
  const extraStyle = mapExtraStyle({ size, square, fontSize, radius, style })

  return {
    size: antdSize,
    style: { ...semanticStyle, ...extraStyle }
  }
}
