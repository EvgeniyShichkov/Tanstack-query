import { useMutation, useQueryClient } from '@tanstack/react-query';
import { editPost } from '@/modules/Posts/api/postsApi.ts';
import type { Post } from '@/modules/Posts/types/posts.ts';
import { QUERY_KEY_POST_DETAILS } from '@/modules/Posts/hooks/queries/useGetPostDetails/useGetPostDetails.ts';

export const MUTATION_POST_DETAILS_KEY = ['postDetails'];

export function usePostDetailsMutation() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: MUTATION_POST_DETAILS_KEY,
        mutationFn: (post: Post) => editPost(post),
        onSuccess: (_, post) => {
            queryClient.setQueryData(
                [...QUERY_KEY_POST_DETAILS, String(post.id)],
                (oldData: Post) => ({
                    ...oldData,
                    ...post,
                }),
            );
        },
        onError: () => {
            console.log('Ошибка при редактировании');
        },
        onSettled: () => {
            console.log('finally');
        },
    });
}
