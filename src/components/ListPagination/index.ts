import Combo from './Combo'
import Modal from './Modal'
import Main from './Main'

import type { ListPaginationComponents } from './types/ListPagination.modules.types'

const ListPagination = {} as ListPaginationComponents

ListPagination.Combo = Combo
ListPagination.Modal = Modal
ListPagination.Main = Main

export default ListPagination

export * from './types'
