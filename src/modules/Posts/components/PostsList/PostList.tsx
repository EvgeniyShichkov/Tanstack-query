import type { FC } from 'react';
import { useGetPosts } from '@/modules/Posts/hooks/queries/useGetPosts/useGetPosts.ts';
import { PostItem } from '../../components/PostItem/PostItem.tsx';
import { useSelector } from 'react-redux';
import {
    getPostsFilterLimit,
    getPostsFilter,
    getPostsFilterSearchText,
} from '@/modules/Posts/selectors/getPostsFilter.ts';

export interface PostListProps {
    className?: string;
}

export const PostList: FC<PostListProps> = () => {
    const page = useSelector(getPostsFilter);
    const limit = useSelector(getPostsFilterLimit);
    const searchText = useSelector(getPostsFilterSearchText);

    const { data: posts, isPending, isError, error } = useGetPosts({ page, limit, searchText });

    if (isPending) {
        return (
            <div className={'grid grid-cols-4 gap-4 mt-4!'}>
                {new Array(20).fill(0).map((_, idx) => (
                    <div
                        key={idx}
                        className="flex w-full animate-pulse space-x-4 size-40 bg-gray-200"
                    ></div>
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div>
                <h3>{error.message}</h3>
            </div>
        );
    }
    return (
        <div className={'grid grid-cols-4 auto-rows-fr gap-4 mt-4!'}>
            {posts.data?.map((post) => (
                <PostItem key={post.id} post={post} />
            ))}
        </div>
    );
};
