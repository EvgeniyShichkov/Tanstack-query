import { api } from '@/core/api/api.ts';
import type { Post } from '../types/posts.ts';

export type GetPostsArgs = { page: number; limit: number; searchText: string };

export type ReturnTypeGetPosts = { data: Post[]; totalCount: number };

export async function getPosts({
    page,
    limit,
    searchText,
}: GetPostsArgs): Promise<ReturnTypeGetPosts> {
    const response = await api.get<Post[]>('/posts', {
        params: {
            _page: page || 1,
            _limit: limit || 10,
            q: searchText || undefined,
        },
    });
    return { data: response.data, totalCount: response.headers['x-total-count'] };
}

export async function getPostById(postId: string) {
    const response = await api.get<Post>(`/posts/${postId}`, {
        params: {
            _expand: 'user',
        },
    });
    return response.data;
}

export async function editPost(post: Post) {
    const response = await api.put<Post>(`/posts/${post.id}`, post);
    return response.data;
}

export async function removePost(postId: string) {
    const response = await api.delete<Post>(`/posts11/${postId}`);
    return response.data;
}
