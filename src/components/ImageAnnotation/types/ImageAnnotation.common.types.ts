import type { CSSProperties } from 'react'

/** 标注形状：四边形顶点，原图像素坐标（未缩放） */
export type ImageAnnotationPoint = [number, number]

export interface ImageAnnotationItem {
  polygon: ImageAnnotationPoint[]
  id?: string
  type?: 'rect' | 'polygon'
  className?: string
  style?: CSSProperties
  [key: string]: unknown
}

export interface ImageAnnotationChangeOptions {
  currentItem: ImageAnnotationItem
  action?: 'delete' | 'update'
}
