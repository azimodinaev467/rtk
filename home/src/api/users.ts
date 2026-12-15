import type { IAddUser, IData, IUser } from '@/types/user'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const usersApi = createApi({
  reducerPath: 'users',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/users',
  }),
  tagTypes: ['Users'],
  endpoints: (build) => ({
    getUsers: build.query<IData, null>({
      query: () => '',
      providesTags: ['Users'],
    }),
    deleteUsers: build.mutation<void, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),
    addUsers: build.mutation<IUser, IAddUser>({
      query: (body) => ({
        url: '',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Users'],
    }),
  }),
})

export const { useGetUsersQuery, useDeleteUsersMutation, useAddUsersMutation } = usersApi
