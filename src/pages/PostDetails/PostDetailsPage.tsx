import type { FC } from 'react';
import { PostDetails } from '@/modules';

export interface PostDetailsPageProps {
    className?: string;
}

export const PostDetailsPage: FC<PostDetailsPageProps> = () => {
    return (
        <div>
            <PostDetails />
        </div>
    );
};
