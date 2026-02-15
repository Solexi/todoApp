import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createTodo, deleteTodo, getTodoById, getTodos, updateTodo } from '../api/todos'

export function useTodosQuery(owner) {
  return useQuery({
    queryKey: ['todos', owner?.id ?? owner?._id ?? owner?.email ?? 'anonymous'],
    queryFn: () => getTodos(owner),
  })
}

export function useTodoDetailsQuery(id) {
  return useQuery({
    queryKey: ['todos', String(id)],
    queryFn: () => getTodoById(id),
    enabled: Boolean(id),
  })
}

export function useCreateTodoMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })
}

export function useUpdateTodoMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }) => updateTodo(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      queryClient.invalidateQueries({ queryKey: ['todos', String(variables.id)] })
    },
  })
}

export function useDeleteTodoMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })
}
