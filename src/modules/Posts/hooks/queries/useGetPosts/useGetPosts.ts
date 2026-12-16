import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getPosts, type ReturnTypeGetPosts } from '../../../api/postsApi.ts';
import { GET_POSTS } from '@/modules/Posts/const/keys.ts';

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
        queryKey: [...GET_POSTS, page, limit, searchText],
        queryFn: () => getPosts({ page, limit, searchText }),
        placeholderData: keepPreviousData,
    });
}
