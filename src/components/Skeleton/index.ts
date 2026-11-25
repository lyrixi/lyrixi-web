import Avatar from './components/Avatar'
import Title from './components/Title'
import Item from './components/Item'
import Paragraph from './components/Paragraph'
import Tabs from './components/Tabs'
import List from './List'
import Detail from './Detail'
import Edit from './Edit'

import type { SkeletonComponents } from './types/Skeleton.modules.types'

const Skeleton = {} as SkeletonComponents

Skeleton.Avatar = Avatar
Skeleton.Title = Title
Skeleton.Item = Item
Skeleton.Paragraph = Paragraph
Skeleton.Tabs = Tabs
Skeleton.List = List
Skeleton.Detail = Detail
Skeleton.Edit = Edit

export default Skeleton

export * from './types'
