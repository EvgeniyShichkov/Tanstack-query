import type { FC } from 'react';
import { useGetPostDetails } from '../../hooks/useGetPostDetails/useGetPostDetails.ts';
import { useParams } from 'react-router';

export interface IPostDetailsProps {
    className?: string;
}

export const PostDetails: FC<IPostDetailsProps> = () => {
    const { postId } = useParams<{ postId: string }>();
    const { data: postDetails, isFetching, isPending, isError, error } = useGetPostDetails(postId);
    return <div>PostDetails</div>;
};
