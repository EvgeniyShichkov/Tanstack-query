import { type InfiniteData, useMutation, useQueryClient } from '@tanstack/react-query';

import { setNotification } from '@/modules/Notification';
import type { Todo } from '@/modules/Todos';
import { setCompletedTodo } from '@/modules/Todos/api/todosApi.ts';
import { GET_TODOS, SET_COMPLETED } from '@/modules/Todos/const/keys.ts';

export function useToggleCompletedTodo() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: SET_COMPLETED,
        mutationFn: (newTodo: Todo) => setCompletedTodo(newTodo),
        onMutate: async (newTodo) => {
            await queryClient.cancelQueries({ queryKey: GET_TODOS });

            const previousTodos = queryClient.getQueriesData<InfiniteData<Todo>>({
                queryKey: GET_TODOS,
            });

            queryClient.setQueriesData<InfiniteData<Todo>>({ queryKey: GET_TODOS }, (oldData) => {
                if (!oldData) return oldData;

                return {
                    ...oldData,
                    pages: oldData?.pages.map((t) =>
                        t.id === newTodo.id ? { ...t, ...newTodo } : t,
                    ),
                };
            });

            return { previousTodos };
        },
        onSuccess: () =>
            setNotification({ message: 'TODO успешно отредактирован', type: 'success' }),

        onError: (err, _, onMutateResult) => {
            queryClient.setQueriesData({ queryKey: GET_TODOS }, onMutateResult?.previousTodos);
            setNotification({ message: 'Ошибка при редактировании', type: 'danger' });
            console.error('Ошибка при редактировании', err);
        },

        onSettled: () => queryClient.invalidateQueries({ queryKey: GET_TODOS }),
    });
}
