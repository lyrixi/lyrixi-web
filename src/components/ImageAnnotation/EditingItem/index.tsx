import React from 'react'

import type { EditingItemProps } from './EditingItem.types'
import EditingItemPolygon from './Polygon'
import EditingItemRect from './Rect'

function EditingItem({ item, onPolygonChange, type }: EditingItemProps) {
  if (type === 'polygon') {
    return <EditingItemPolygon item={item} onPolygonChange={onPolygonChange} />
  }

  return <EditingItemRect item={item} onPolygonChange={onPolygonChange} />
}

export default EditingItem
