import { type FC, memo, type MouseEvent, useCallback } from 'react';
import type { Post } from '../../types/posts.ts';
import { Link } from 'react-router';
import { usePostRemoveMutation } from '@/modules/Posts/hooks/mutations/postDetailsMutation/usePostDetailsMutation.ts';

export interface IPostItemProps {
    className?: string;
    post: Post;
}

export const PostItem: FC<IPostItemProps> = memo(({ post }) => {
    const removePostMutate = usePostRemoveMutation();
    const onRemove = useCallback(
        (e: MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            e.preventDefault();
            removePostMutate.mutate(String(post.id));
        },
        [removePostMutate, post],
    );
    return (
        <Link to={`/post/${post.id}`}>
            <div
                className={
                    'border-1 h-full rounded-md cursor-pointer hover:bg-blue-200 shadow-xl relative'
                }
            >
                <div className={'absolute top-1 right-1'}>
                    <button className={'cursor-pointer hover:text-red-500'} onClick={onRemove}>
                        &#10005;
                    </button>
                </div>
                <div className={'flex flex-col items-center gap-2'}>
                    <p className="px-2!">
                        Номер поста: <strong>{post.id}</strong>
                    </p>
                    <hr className="w-full" />
                    <h2 className="px-2!">{post.title}</h2>
                    <hr className="w-full" />
                    <small className="px-2!">{post.body}</small>
                </div>
            </div>
        </Link>
    );
});
