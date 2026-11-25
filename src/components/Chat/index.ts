import List from './List'
import Item from './Item'

import type { ChatComponents } from './types/Chat.modules.types'

const Chat = {} as ChatComponents

Chat.List = List
Chat.Item = Item

export default Chat

export * from './types'
