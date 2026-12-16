import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPostById } from '@/modules/Posts/api/postsApi.ts';
import type { Post } from '@/modules/Posts/types/posts.ts';
import { QUERY_GET_POSTS_KEY } from '@/modules/Posts/hooks/postsQuery/useGetPosts/useGetPosts.ts';

export const QUERY_KEY_POST_DETAILS = ['postDetails'];

export function useGetPostDetails(postId?: string) {
    const queryClient = useQueryClient();
    return useQuery({
        queryKey: [...QUERY_KEY_POST_DETAILS, postId],
        queryFn: () => getPostById(postId!),
        enabled: Boolean(postId),
        placeholderData: () => {
            const queries = queryClient.getQueriesData({ queryKey: QUERY_GET_POSTS_KEY });
            if (queries.length) {
                const [_, queryData] = queries?.at(-1) as [
                    [],
                    { data: Post[]; totalCount: number },
                ];
                return queryData?.data?.find((post) => String(post.id) === postId);
            }
        },
    });
}
