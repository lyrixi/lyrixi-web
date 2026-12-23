---
group:
  title: Data Entry
  order: 2
order: 1
title: ImageAnnotation
toc: content
---

# ImageAnnotation

Image annotation component for drawing and editing rectangular regions on images (migrated from Vott).

## When to use

- Display bounding boxes from recognition or business data
- Let users draw annotations on an image

## Demo

<code src="./demos/ImageAnnotation.tsx"></code>

## API

### Props

| Prop      | Description     | Type                    | Default |
| --------- | --------------- | ----------------------- | ------- |
| id        | Root element id | `string`                | -       |
| src       | Image URL       | `string`                | -       |
| list      | Shape list      | `ImageAnnotationItem[]` | `[]`    |
| style     | Root style      | `CSSProperties`         | -       |
| className | Root class name | `string`                | -       |

`polygon` in each item uses **original image pixel** coordinates (four corners).

### Ref

| Prop    | Description                         | Type                     |
| ------- | ----------------------------------- | ------------------------ |
| element | Root DOM                            | `HTMLDivElement \| null` |
| delete  | Remove by `deleteId`, or the annotation in edit state when omitted | `(deleteId?: string) => boolean` |
