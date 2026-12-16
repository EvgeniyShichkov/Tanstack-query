import { useInfiniteQuery } from '@tanstack/react-query';

import { getTodos } from '@/modules/Todos/api/todosApi.ts';
import { GET_TODOS } from '@/modules/Todos/const/keys.ts';

export function useGetTodos({ limit }: { limit: number }) {
    return useInfiniteQuery({
        queryKey: [...GET_TODOS, { limit }],
        queryFn: ({ pageParam }) => getTodos({ limit, page: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
            if (lastPage.length < limit) {
                return undefined;
            }
            return allPages.length + 1;
        },
    });
}
