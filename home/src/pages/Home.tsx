import {
  useAddUsersMutation,
  useDeleteUsersMutation,
  useGetUsersQuery,
} from '@/api/users'
import { useState, type FormEvent } from 'react'

export function Home() {
  const { data, isLoading, isError, refetch } = useGetUsersQuery(null)
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUsersMutation()
  const [addUser, { isLoading: isAdding }] = useAddUsersMutation()

  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [status, setStatus] = useState(true)
  const [formError, setFormError] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  async function handleAddUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    const parsedAge = Number(age)

    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setFormError('Name must be between 2 and 50 characters.')
      return
    }
    if (!Number.isInteger(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      setFormError('Age must be a whole number between 1 and 120.')
      return
    }

    setFormError('')
    try {
      await addUser({
        name: trimmedName,
        age: parsedAge,
        status,
      }).unwrap()
      setName('')
      setAge('')
      setStatus(true)
    } catch {
      setFormError('Failed to add user. Please check your input and try again.')
    }
  }

  async function handleDeleteUser(id: number) {
    setDeletingId(id)
    try {
      await deleteUser(id).unwrap()
    } finally {
      setDeletingId(null)
    }
  }

  const users = data?.data ?? []

  return (
    <main className="min-h-screen w-full bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <header className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
         
            </h1>
            <p className="text-sm text-slate-600">
             {data?.totalCount ?? users.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => refetch()}
            className="w-fit rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Refresh
          </button>
        </header>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="mb-4 text-base font-semibold text-slate-900">
            Add User
          </h2>
          <form
            onSubmit={handleAddUser}
            className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end"
          >
            <div className="sm:col-span-5">
              <label
                htmlFor="user-name"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Name
              </label>
              <input
                id="user-name"
                name="userName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alisher"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="user-age"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Age
              </label>
              <input
                id="user-age"
                name="userAge"
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="21"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center gap-2 pb-2 sm:col-span-2">
              <input
                id="user-status"
                name="userStatus"
                type="checkbox"
                checked={status}
                onChange={(e) => setStatus(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <label
                htmlFor="user-status"
                className="text-sm font-medium text-slate-700"
              >
                Active
              </label>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isAdding}
                className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isAdding ? 'Adding...' : 'Add'}
              </button>
            </div>
          </form>

          {formError ? (
            <p className="mt-3 text-sm text-red-600" role="alert">
              {formError}
            </p>
          ) : null}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
          {isLoading ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Loading users...
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center gap-3 p-8 text-center">
              <p className="text-sm text-red-600">
                Could not load users from the server.
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Try again
              </button>
            </div>
          ) : users.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No users found.
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {users.map((e) => {
                const isItemDeleting = isDeleting && deletingId === e.id
                return (
                  <li
                    key={e.id}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-base font-semibold text-slate-900">
                        {e.name}
                      </h3>
                      <span className="text-sm text-slate-500">
                        Age: {e.age}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          e.status
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {e.status ? 'Active' : 'Inactive'}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={isItemDeleting}
                      onClick={() => handleDeleteUser(e.id)}
                      className="w-fit rounded-lg border border-red-200 bg-red-50 px-3.5 py-1.5 text-sm font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isItemDeleting ? 'deleting...' : 'delete'}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default Home
