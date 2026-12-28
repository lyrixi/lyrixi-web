import React, { useRef, useState, type ComponentRef } from 'react'
import { Button, Page, ActionSheet, type ListItem } from 'lyrixi-web'
const list = [
  { id: '1', name: '测试Node' },
  { id: '2', name: '测试1' },
  { id: '3', name: '测试2' },
  { id: '4', name: '测试3' },
  { id: '5', name: '测试4' },
  { id: '6', name: '测试4' },
  { id: '7', name: '测试5' },
  { id: '8', name: '测试6' },
  { id: '9', name: '测试7' },
  { id: '10', name: '测试8' },
  { id: '11', name: '测试9' },
  { id: '12', name: '测试10' },
  { id: '13', name: '测试11' },
  { id: '14', name: '测试12' },
  { id: '15', name: '测试13' },
  { id: '16', name: '测试14' }
]

export default function ActionSheetModalDemo() {
  const buttonRef = useRef<ComponentRef<typeof Button>>(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState<ListItem | null>(null)

  return (
    <Page>
      <Page.Main>
        <Button ref={buttonRef} onClick={() => setOpen(true)}>
          Open
        </Button>
        {JSON.stringify(value)}
        <ActionSheet.Modal
          referenceElement={buttonRef.current?.element}
          open={open}
          value={value}
          list={list}
          onChange={(newValue) => {
            console.log('onChange:', newValue)
            setValue(newValue)
          }}
          onClose={() => {
            setOpen(false)
            console.log('onClose')
          }}
        />
      </Page.Main>
    </Page>
  )
}
