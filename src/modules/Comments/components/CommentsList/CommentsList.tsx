import type { FC } from 'react';
import { useGetComments } from '@/modules/Comments/hooks/queries/useGetComments/useGetComments.ts';

export interface ICommentsListProps {
    className?: string;
    postId: string;
}

export const CommentsList: FC<ICommentsListProps> = ({ postId }) => {
    const { data: comments, isPending, isError, error } = useGetComments(postId);
    if (isPending) {
        return new Array(4)
            .fill(0)
            .map((_, idx) => (
                <div
                    key={idx}
                    className={
                        'flex mt-4! rounded-md w-full animate-pulse space-x-4 size-25 bg-gray-200'
                    }
                />
            ));
    }

    if (isError) {
        return (
            <div className={'border-1 bg-blue-100 rounded-md mt-4! p-4!'}>
                <p>{error.message}</p>
            </div>
        );
    }
    return (
        <div className={'flex flex-col gap-2 mt-4!'}>
            {comments.map((comment) => (
                <div key={comment.id} className={'border-1 bg-blue-100 rounded-md  p-4!'}>
                    <p>
                        email: <strong>{comment.email}</strong>
                    </p>
                    <p>
                        name: <strong>{comment.name}</strong>
                    </p>
                    <p>
                        body: <small>{comment.body}</small>
                    </p>
                </div>
            ))}
        </div>
    );
};
