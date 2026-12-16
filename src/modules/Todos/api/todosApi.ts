import type { Todo } from '@/modules/Todos';

import { api } from '@/core/api/api.ts';

export type GetTodosArgs = { page: number; limit: number };

export async function getTodos({ limit, page }: GetTodosArgs) {
    const response = await api.get<Todo[]>('/todos', {
        params: {
            _page: page || 1,
            _limit: limit || 10,
        },
    });
    return response.data;
}

export async function setCompletedTodo(todo: Todo) {
    const response = await api.put<Todo>(`/todos/${todo.id}`, todo);
    return response.data;
}
