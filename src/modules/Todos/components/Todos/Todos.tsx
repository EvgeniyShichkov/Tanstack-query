import { type FC, useCallback, useMemo } from 'react';

import type { Todo } from '@/modules/Todos';
import { TodoItem } from '@/modules/Todos/components/TodoItem/TodoItem.tsx';
import { useToggleCompletedTodo } from '@/modules/Todos/hooks/mutations/useToggleCompletedTodo/useToggleCompletedTodo.ts';
import { useGetTodos } from '@/modules/Todos/hooks/queries/useGetTodos/useGetTodos.ts';

import { InfiniteScroll } from '@/core/ui';

export interface ITodosProps {
    className?: string;
}

export const Todos: FC<ITodosProps> = () => {
    const { data, fetchNextPage, isFetchingNextPage } = useGetTodos({ limit: 20 });
    const todos = useMemo(() => data?.pages.flatMap((page) => page) ?? [], [data]);
    const toggleCompletedTodo = useToggleCompletedTodo();

    const handleChange = useCallback(
        (todo: Todo) => {
            toggleCompletedTodo.mutate(todo);
        },
        [toggleCompletedTodo],
    );
    return (
        <InfiniteScroll isLoading={isFetchingNextPage} onLoadMore={fetchNextPage}>
            {todos?.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onChange={handleChange} />
            ))}
        </InfiniteScroll>
    );
};
