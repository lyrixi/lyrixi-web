import React, { useState } from 'react'
import { Page, Modal, NavBar, Divider } from 'lyrixi-web'

export default function ModalFooterBarModalDemo() {
  const [open, setOpen] = useState(false)

  function handleToggle() {
    setOpen(!open)
  }

  function handleOk() {
    console.log('确定按钮被点击')
  }

  return (
    <Page>
      <Page.Header className="lyrixi-text-center">FooterBarModal</Page.Header>
      <Page.Main className="lyrixi-bg-white">
        <Divider onClick={handleToggle}>FooterBarModal open toggle</Divider>
        <Modal.FooterBarModal open={open} onClose={() => setOpen(false)} okVisible onOk={handleOk}>
          <NavBar title="Title" />
          <div style={{ height: '300px', width: '100%' }}>Content</div>
        </Modal.FooterBarModal>
      </Page.Main>
    </Page>
  )
}
