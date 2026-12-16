import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getPosts, type ReturnTypeGetPosts } from '../../../api/postsApi.ts';

export const QUERY_GET_POSTS_KEY = ['getPosts'];

export function useGetPosts({
    page,
    limit,
    searchText,
}: {
    page: number;
    limit: number;
    searchText: string;
}) {
    return useQuery<ReturnTypeGetPosts>({
        queryKey: [...QUERY_GET_POSTS_KEY, page, limit, searchText],
        queryFn: () => getPosts({ page, limit, searchText }),
        placeholderData: keepPreviousData,
    });
}
