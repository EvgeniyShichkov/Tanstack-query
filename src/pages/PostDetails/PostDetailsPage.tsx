import type { FC } from 'react';
import { PostDetails } from '@/modules/Posts';
import { AddCommentForm, CommentsList } from '@/modules/Comments';
import { useParams } from 'react-router';

export interface PostDetailsPageProps {
    className?: string;
}

const PostDetailsPage: FC<PostDetailsPageProps> = () => {
    const { postId } = useParams<{ postId: string }>();

    if (!postId) {
        return null;
    }
    return (
        <div>
            <PostDetails postId={postId} />
            <AddCommentForm postId={postId} />
            <CommentsList postId={postId} />
        </div>
    );
};

export default PostDetailsPage;
