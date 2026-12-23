---
group:
  title: 数据录入
  order: 2
order: 1
title: ImageAnnotation
toc: content
---

# ImageAnnotation

图像标注组件，用于在图片上绘制、编辑矩形标注区域（由原 Vott 组件迁移）。

## 何时使用

- 需要在图片上展示 AI 或业务返回的框选区域
- 需要用户在图片上拖拽绘制标注

## 代码演示

<code src="./demos/ImageAnnotation.tsx"></code>

## API

### 属性

| 属性      | 说明       | 类型                    | 默认值 |
| --------- | ---------- | ----------------------- | ------ |
| id        | 根节点 id  | `string`                | -      |
| src       | 图片地址   | `string`                | -      |
| list      | 标注数据   | `ImageAnnotationItem[]` | `[]`   |
| editable  | 编辑工具   | `'rect' \| 'polygon'`   | -      |
| style     | 根节点样式 | `CSSProperties`         | -      |
| className | 根节点类名 | `string`                | -      |

`ImageAnnotationItem` 中 `polygon` 为四个顶点 `[[x,y], ...]`，坐标为**原图像素**（未经显示缩放）。

### Ref

| 属性    | 说明                     | 类型                     |
| ------- | ------------------------ | ------------------------ |
| element | 根 DOM                   | `HTMLDivElement \| null` |
| delete  | 删除标注；不传参时删当前编辑态项 | `(deleteId?: string) => boolean` |
