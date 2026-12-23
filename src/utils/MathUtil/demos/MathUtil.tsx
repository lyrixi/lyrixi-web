import React from 'react'
import vconsole from 'vconsole'

import { MathUtil, Page, Divider } from 'lyrixi-web'

new vconsole()

export default function MathUtilDemo() {
  return (
    <Page>
      <Page.Main>
        <h2>组件</h2>
        <Divider>计算</Divider>
        {MathUtil.strip(0.1 * 0.2)}
        <Divider>randomUUID()</Divider>
        <div style={{ margin: '4px 12px' }}>MathUtil.randomUUID() → {MathUtil.randomUUID()}</div>
      </Page.Main>
    </Page>
  )
}
