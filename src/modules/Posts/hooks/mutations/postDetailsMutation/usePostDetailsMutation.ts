import { useMutation, useQueryClient } from '@tanstack/react-query';
import { editPost, removePost } from '@/modules/Posts/api/postsApi.ts';
import type { Post } from '@/modules/Posts/types/posts.ts';
import {
    EDIT_POST,
    GET_POSTS,
    GET_POSTS_DETAILS,
    REMOVE_POST,
} from '@/modules/Posts/const/keys.ts';
import { setNotification } from '@/modules/Notification/services/setNotification/setNotification.ts';

type ReturnTypeGetPosts = { data: Post[]; totalCount: number };

export function usePostEditMutation() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: EDIT_POST,
        mutationFn: (post: Post) => editPost(post),
        onMutate: async (post) => {
            await queryClient.cancelQueries({ queryKey: GET_POSTS_DETAILS });

            const previousQueries = queryClient.getQueriesData<Post>({
                queryKey: GET_POSTS_DETAILS,
            });
            queryClient.setQueryData([...GET_POSTS_DETAILS, String(post.id)], (oldData: Post) => ({
                ...(oldData ?? {}),
                ...post,
            }));

            return previousQueries;
        },
        onSuccess: () => {
            setNotification({ message: 'Post успешно отредактирован', type: 'success' });
        },
        onError: (error, _, context) => {
            context?.forEach(([queryKey, queryData]) => {
                queryClient.setQueryData(queryKey, queryData);
            });
            setNotification({ message: 'Ошибка при редактировании', type: 'danger' });
            console.error('Ошибка при редактировании', error);
        },
        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: GET_POSTS_DETAILS });
            console.log('finally');
        },
    });
}

const onRemovePost = (postId: string) => (oldData: ReturnTypeGetPosts) => ({
    ...oldData,
    data: oldData.data.filter((p) => p.id !== Number(postId)),
    totalCount: oldData.totalCount - 1,
});

export function usePostRemoveMutation() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: REMOVE_POST,
        mutationFn: (postId: string) => removePost(postId),

        onMutate: async (postId) => {
            await queryClient.cancelQueries({ queryKey: GET_POSTS });

            const previousQueries = queryClient.getQueriesData<ReturnTypeGetPosts>({
                queryKey: GET_POSTS,
            });

            queryClient.setQueriesData({ queryKey: GET_POSTS }, onRemovePost(postId));

            return previousQueries;
        },
        onSuccess: () => {
            setNotification({ message: 'Post успешно Удален', type: 'success' });
        },
        onError: (error, postId, previousQueries) => {
            previousQueries?.forEach(([queryKey, data]) => {
                queryClient.setQueryData(queryKey, data);
            });
            setNotification({ message: 'Ошибка при удалении', type: 'danger' });
            console.error(`Error removing post: ${postId}`, error);
        },
        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: GET_POSTS });
            console.log('finally');
        },
    });
}
