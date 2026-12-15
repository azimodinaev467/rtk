  export interface IUser {
  id: number
  name: string
  age: number
  status: boolean
  createdAt: string
}

export interface IData {
  data: IUser[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export interface IAddUser {
  name: string
  age: number
  status?: boolean
}
