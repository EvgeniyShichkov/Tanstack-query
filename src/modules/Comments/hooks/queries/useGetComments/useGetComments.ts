import { useQuery } from '@tanstack/react-query';
import { GET_COMMENTS } from '@/modules/Comments/const/keys.ts';
import { getComments } from '@/modules/Comments/api/commentsApi.ts';
import type { Comment } from '@/modules/Comments/types/comments.ts';

export function useGetComments(postId?: string) {
    return useQuery<Comment[]>({
        queryKey: [...GET_COMMENTS, postId],
        queryFn: () => getComments(postId!),
        enabled: !!postId,
    });
}
