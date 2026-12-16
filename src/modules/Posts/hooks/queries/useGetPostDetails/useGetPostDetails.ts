import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPostById } from '@/modules/Posts/api/postsApi.ts';
import type { Post } from '@/modules/Posts/types/posts.ts';
import { GET_POSTS_DETAILS, GET_POSTS } from '@/modules/Posts/const/keys.ts';

export function useGetPostDetails(postId?: string) {
    const queryClient = useQueryClient();
    return useQuery({
        queryKey: [...GET_POSTS_DETAILS, postId],
        queryFn: () => getPostById(postId!),
        enabled: Boolean(postId),
        placeholderData: () => {
            const queries = queryClient.getQueriesData({ queryKey: GET_POSTS });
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
