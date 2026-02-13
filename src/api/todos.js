import apiClient from './client'

function toTaskPayload(payload, { requireName = false } = {}) {
  const taskPayload = {}

  if (payload?.title !== undefined || payload?.name !== undefined) {
    const resolvedName = payload?.title ?? payload?.name
    taskPayload.name = resolvedName
    taskPayload.title = resolvedName
  } else if (requireName) {
    taskPayload.name = 'Untitled Task'
    taskPayload.title = 'Untitled Task'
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

export async function getTodos() {
  const { data } = await apiClient.get('/tasks')
  return Array.isArray(data) ? data : data?.data ?? []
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
