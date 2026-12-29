import type { CSSProperties } from 'react'

import type { ButtonProps as AntButtonProps, GlobalToken } from 'antd'

import type { ButtonColor } from '../../types/Button.Color.types'
import type { ButtonSize } from '../../types/Button.Size.types'
import type { ButtonVariant } from '../../types/Button.Variant.types'

// 内库使用-start
import type { FontSize, Radius } from './../../../../utils/VariablesUtil'
// 内库使用-end

/* 测试使用-start
import type { FontSize, Radius } from 'lyrixi-web'
测试使用-end */

export interface ButtonGetStyleParams {
  color?: ButtonColor
  variant?: ButtonVariant
  size?: ButtonSize | string | number
  square?: boolean
  fontSize?: FontSize | string | number
  radius?: Radius | string | number
  style?: CSSProperties
  token: GlobalToken
  disabled?: boolean
}

export type ButtonAntSize = 'small' | 'middle' | 'large' | undefined

export interface ButtonGetStyleResult {
  size: ButtonAntSize
  style: CSSProperties
}

export type MapAntColorResult = AntButtonProps['color']
