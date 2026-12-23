import React, { useRef, useState } from 'react'

import type { ImageAnnotationItem, ImageAnnotationRef } from 'lyrixi-web'
import { Page, ImageAnnotation, Button, Input } from 'lyrixi-web'
import fridgeSrc from './fridge.jpg'
import list from './list'

export default function ImageAnnotationDemo() {
  const annotationRef = useRef<ImageAnnotationRef>(null)
  const [annotationList, setAnnotationList] = useState<ImageAnnotationItem[]>(list)
  const [editable, setEditable] = useState<'rect' | 'polygon'>('rect')
  const [borderColor, setBorderColor] = useState('#089927')

  const handleDelete = () => {
    annotationRef.current?.delete('1')
  }

  const handleDeleteSelected = () => {
    annotationRef.current?.delete()
  }

  return (
    <Page>
      <Page.Header>
        <Button
          className="flex"
          color={editable === 'rect' ? 'primary' : 'default'}
          onClick={() => setEditable('rect')}
        >
          矩形工具
        </Button>
        <Button
          className="flex"
          color={editable === 'polygon' ? 'primary' : 'default'}
          onClick={() => setEditable('polygon')}
        >
          多边形工具
        </Button>
        <Button className="flex danger" onClick={handleDeleteSelected}>
          删除选中标注
        </Button>
        <Button className="flex danger" onClick={handleDelete}>
          删除指定id标注
        </Button>
        <Input.Text type="color" value={borderColor} onChange={setBorderColor} />
      </Page.Header>
      <Page.Main>
        <ImageAnnotation
          ref={annotationRef}
          editable={editable}
          borderColor={borderColor}
          style={{ height: '700px' }}
          list={annotationList}
          src={fridgeSrc}
          onChange={(newList, options) => {
            setAnnotationList(newList)
            console.log(newList, options)
          }}
        />
        <div style={{ height: '1000px', backgroundColor: 'red' }}></div>
      </Page.Main>
    </Page>
  )
}
