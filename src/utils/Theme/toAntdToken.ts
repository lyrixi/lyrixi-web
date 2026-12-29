import type { ThemeConfig } from 'antd'

import type { Variables } from '../VariablesUtil'

function parsePx(value?: string): number | undefined {
  if (!value) return undefined
  const n = parseFloat(value)
  return Number.isFinite(n) ? n : undefined
}

export default function toAntdToken(vars: Variables): NonNullable<ThemeConfig['token']> {
  return {
    colorPrimary: vars['lyrixi-color-primary'],
    colorSuccess: vars['lyrixi-color-success'],
    colorWarning: vars['lyrixi-color-warning'],
    colorError: vars['lyrixi-color-danger'],
    colorInfo: vars['lyrixi-color-info'],
    colorText: vars['lyrixi-color-default'],
    colorTextSecondary: vars['lyrixi-color-secondary'],
    colorBorder: vars['lyrixi-border-color'],
    colorBgLayout: vars['lyrixi-bg-default'],
    borderRadius: parsePx(vars['lyrixi-radius-m']),
    fontSize: parsePx(vars['lyrixi-font-size-m']),
    controlHeight: parsePx(vars['lyrixi-height-m'])
  }
}
