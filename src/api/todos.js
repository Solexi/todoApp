import apiClient from './client'

function toTaskPayload(payload, { requireName = false } = {}) {
  const taskPayload = {}

  if (payload?.title !== undefined || payload?.name !== undefined) {
    const resolvedName = payload?.title ?? payload?.name
    taskPayload.name = resolvedName
  } else if (requireName) {
    taskPayload.name = 'Untitled Task'
  }

  if (payload?.description !== undefined) {
    taskPayload.description = payload.description
  }

  if (payload?.status !== undefined) {
    taskPayload.status = payload.status
  } else if (payload?.completed !== undefined) {
    taskPayload.status = payload.completed ? 'DONE' : 'TODO'
  } else if (requireName) {
    taskPayload.status = 'TODO'
  }

  return taskPayload
}

function filterTodosByOwner(todos, owner) {
  if (!owner) {
    return todos
  }

  const ownerCandidates = [owner.id, owner._id, owner.email]
    .filter(Boolean)
    .map((value) => String(value).toLowerCase())

  if (ownerCandidates.length === 0) {
    return todos
  }

  return todos.filter((todo) => {
    const todoOwner = todo?.owner

    if (!todoOwner) {
      return false
    }

    if (typeof todoOwner === 'object') {
      const nestedCandidates = [todoOwner.id, todoOwner._id, todoOwner.email]
        .filter(Boolean)
        .map((value) => String(value).toLowerCase())

      return nestedCandidates.some((value) => ownerCandidates.includes(value))
    }

    return ownerCandidates.includes(String(todoOwner).toLowerCase())
  })
}

export async function getTodos(owner) {
  const allTodos = []
  let page = 1
  const limit = 100

  while (page <= 100) {
    const { data } = await apiClient.get('/tasks', {
      params: {
        page,
        limit,
      },
    })

    if (Array.isArray(data)) {
      allTodos.push(...data)
      break
    }

    const pageTodos = Array.isArray(data?.data) ? data.data : []
    allTodos.push(...pageTodos)

    if (!data?.meta?.hasNextPage) {
      break
    }

    page += 1
  }

  return filterTodosByOwner(allTodos, owner)
}

export async function getTodoById(id) {
  const { data } = await apiClient.get(`/tasks/${id}`)
  return data?.data ?? data
}

export async function createTodo(payload) {
  const { data } = await apiClient.post('/tasks', toTaskPayload(payload, { requireName: true }))
  return data?.data ?? data
}

export async function updateTodo(id, payload) {
  const { data } = await apiClient.patch(`/tasks/${id}`, toTaskPayload(payload))
  return data?.data ?? data
}

export async function deleteTodo(id) {
  const { data } = await apiClient.delete(`/tasks/${id}`)
  return data?.data ?? data
}
