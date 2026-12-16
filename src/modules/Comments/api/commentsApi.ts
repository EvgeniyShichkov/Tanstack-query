import { api } from '@/core/api/api.ts';
import type { Comment } from '@/modules/Comments/types/comments.ts';

export async function getComments(postId: string) {
    const response = await api.get('/comments', {
        params: {
            postId,
        },
    });
    return response.data;
}

export async function addComment(body: Omit<Comment, 'id'>) {
    const response = await api.post('/comments', body);
    return response.data;
}
