import React from 'react'

import type { AudioRecorderPanelProps } from '../AudioRecorder.Main.Panel.types'

// 内库使用-start
import ToolBar from './../../../../ToolBar'
import Button from './../../../../Button'
import Message, { type MessageButton } from './../../../../Message'
import NavBar from './../../../../NavBar'
import LocaleUtil from './../../../../../utils/LocaleUtil'
import Icons from './../../../../../icons'
import type { IconRef } from './../../../../Icon'
// 内库使用-end

type NavBarProps = Pick<AudioRecorderPanelProps, 'title' | 'onCollapse' | 'onCancel' | 'onReset'>

export default function NavBarComponent({ title, onCollapse, onCancel, onReset }: NavBarProps) {
  const locale = LocaleUtil.locale

  const moreActionList: { id: string; name: string }[] = []
  if (onCollapse) {
    moreActionList.push({
      id: 'collapse',
      name: locale('悬浮窗录音', 'lyrixi_1da357c8702f881876d9fc7e036cfce1') as string
    })
  }
  if (onCancel || onReset) {
    moreActionList.push({
      id: 'abandon',
      name: locale('放弃', 'lyrixi_5ac2011aeb75fda311b7c73dcf2f78d4') as string
    })
  }

  const handleAbandon = () => {
    const buttons: MessageButton[] = []
    if (onCancel) {
      buttons.push({
        name: locale('确认放弃', 'lyrixi_2edcc6697afc7633dd337d464640fc6d') as string,
        color: 'danger',
        onClick: () => {
          onCancel()
        }
      })
    }
    if (onReset) {
      buttons.push({
        name: locale('重新录制', 'lyrixi_083c62fc884c0d3e2d47cf945460e83e') as string,
        color: 'danger',
        onClick: () => {
          onReset()
        }
      })
    }
    buttons.push({
      name: locale('取消', 'lyrixi_625fb26b4b3340f7872b411f401e754c') as string
    })

    void Message.open({
      title: locale('放弃这段录音？', 'lyrixi_43e0b7d9b410cc5bf6e50d4f6bffaef4'),
      content: locale('放弃后无法恢复', 'lyrixi_0db75c787ca115db75783d6435042486'),
      buttonsDirection: 'vertical',
      buttons
    })
  }

  const _moreButtonRender = () => (
    <NavBar.Button>
      <ToolBar.List
        right={12}
        divider={null}
        placeholder="List"
        comboRender={({ comboRef, onClick }) => (
          <Button.Icon
            ref={comboRef as React.RefObject<IconRef>}
            svg={Icons.ThreeDots}
            size={20}
            onClick={onClick}
          />
        )}
        onChange={(item) => {
          if (item === null || Array.isArray(item)) {
            return
          }
          if (item.id === 'collapse') {
            onCollapse?.()
            return
          }
          if (item.id === 'abandon') {
            handleAbandon()
            return
          }
        }}
        list={moreActionList}
        formatViewItem={(item) => ({
          name: item.name,
          id: item.id,
          style:
            item.id === 'abandon'
              ? {
                  color: 'red'
                }
              : undefined
        })}
      />
    </NavBar.Button>
  )

  return (
    <NavBar
      title={title || locale('录音', 'lyrixi_beacda022a81cb946ba95779137d7436')}
      onBack={onCollapse}
      rightRender={moreActionList.length > 0 ? _moreButtonRender : undefined}
    />
  )
}
