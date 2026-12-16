import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ADD_COMMENT, GET_COMMENTS } from '@/modules/Comments/const/keys.ts';
import { addComment } from '@/modules/Comments/api/commentsApi.ts';
import type { Comment } from '@/modules/Comments/types/comments.ts';
import { useId } from 'react';
import { setNotification } from '@/modules/Notification/services/setNotification/setNotification.ts';

export function useAddComment() {
    const id = useId();
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ADD_COMMENT,
        mutationFn: (body: Omit<Comment, 'id'>) => addComment(body),
        onMutate: async (comment) => {
            await queryClient.cancelQueries({ queryKey: GET_COMMENTS });

            const previousComments = queryClient.getQueriesData({ queryKey: GET_COMMENTS });

            queryClient.setQueriesData({ queryKey: GET_COMMENTS }, (oldData: Comment[]) => [
                { ...comment, id },
                ...oldData,
            ]);

            return { previousComments };
        },
        onSuccess: async () => {
            setNotification({ type: 'success', message: 'Комментарий успешно добавлен' });
        },
        onError: async (error, _, onMutateResult) => {
            onMutateResult?.previousComments.forEach(([queryKey, queryData]) => {
                queryClient.setQueryData(queryKey, queryData);
            });

            setNotification({ type: 'danger', message: 'Произошла ошибка при удалении' });
            console.error(error);
        },
        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: GET_COMMENTS });
        },
    });
}
