import type { FC } from 'react';
import { PostList, PostsFilter } from '@/modules/Posts';

export interface IPostsProps {
    className?: string;
}

const PostsPage: FC<IPostsProps> = () => {
    return (
        <div>
            <PostsFilter />
            <PostList />
        </div>
    );
};

export default PostsPage;
