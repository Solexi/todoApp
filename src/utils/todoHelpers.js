export function getTodoTitle(todo) {
  return todo?.title ?? todo?.task ?? todo?.name ?? 'Untitled Todo'
}

export function getTodoDescription(todo) {
  return todo?.description ?? todo?.details ?? todo?.body ?? 'No description provided.'
}

export function getTodoCompleted(todo) {
  const status = String(todo?.status ?? todo?.state ?? '').toLowerCase()

  if (status === 'completed' || status === 'done' || status === 'closed') {
    return true
  }

  return Boolean(todo?.completed ?? todo?.isCompleted ?? todo?.done)
}

export function getTodoId(todo) {
  return todo?.id ?? todo?._id ?? todo?.todoId
}

export function normalizeTodoList(todos) {
  return todos
    .map((todo) => ({
      ...todo,
      normalizedId: String(getTodoId(todo)),
      normalizedTitle: getTodoTitle(todo),
      normalizedDescription: getTodoDescription(todo),
      normalizedCompleted: getTodoCompleted(todo),
    }))
    .filter((todo) => todo.normalizedId !== 'undefined')
}
