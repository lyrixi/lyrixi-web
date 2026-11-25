import type { CSSProperties } from 'react'

import type { TabBarItem } from './TabBar.common.types'
import type { TabBarSize } from './TabBar.Size.types'

// 内库使用-start
import type { Radius } from './../../../utils/VariablesUtil'
// 内库使用-end

/* 测试使用-start
import type { Radius } from 'lyrixi-web'
测试使用-end */

export interface TabBarSlideProps {
  // Value & Display Value
  id?: string
  value?: TabBarItem
  list?: TabBarItem[]
  descriptionPlacement?: string
  // Status
  disabled?: boolean
  // Style
  gap?: number
  size?: TabBarSize
  radius?: Radius | string | number
  block?: boolean
  className?: string
  style?: CSSProperties
  itemStyle?: CSSProperties
  itemClassName?: string
  checkedStyle?: CSSProperties
  // Events
  onChange?: (item: TabBarItem) => void
}

export interface TabBarSlideRef {
  element: HTMLDivElement | null
}
