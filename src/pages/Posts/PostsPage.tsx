import type { FC } from 'react';
import { PostList, PostsFilter } from '@/modules/Posts';

export interface IPostsProps {
  className?: string;
}

export const Posts: FC<IPostsProps> = () => {
  return (
    <div>
      <PostsFilter />
      <PostList />
    </div>
  );
};
