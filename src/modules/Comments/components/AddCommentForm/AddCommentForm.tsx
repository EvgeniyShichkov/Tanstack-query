import { type FC, memo } from 'react';
import { Input } from '@/core/ui';
import { useAddComment } from '@/modules/Comments/hooks/mutations/useAddComment/useAddComment.ts';
import { useSelector } from 'react-redux';
import { getUser } from '@/modules/Auth';
import { useGetPostDetails } from '@/modules/Posts/hooks/queries/useGetPostDetails/useGetPostDetails.ts';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { schema } from '@/modules/Comments/const/schema.ts';

export interface IAddCommentFormProps {
    className?: string;
    postId: string;
}

export const AddCommentForm: FC<IAddCommentFormProps> = memo(({ postId }) => {
    const addCommentMutate = useAddComment();
    const user = useSelector(getUser);

    const { isPending } = useGetPostDetails(postId);

    const {
        handleSubmit,
        reset,
        register,
        formState: { errors },
    } = useForm<{ comment: string }>({ mode: 'onChange', resolver: zodResolver(schema) });

    const onSubmit: SubmitHandler<{ comment: string }> = (formValue) => {
        const body = {
            postId: Number(postId),
            name: user.username,
            email: user.email,
            body: formValue.comment,
        };
        addCommentMutate.mutate(body);
        reset();
    };

    if (isPending) {
        return (
            <div
                className={
                    'flex mt-4! rounded-md w-full animate-pulse space-x-4 size-30 bg-gray-200'
                }
            />
        );
    }

    return (
        <form
            className={'border-1 bg-blue-100 rounded-md p-4! mt-2! flex items-end gap-2 w-full'}
            onSubmit={handleSubmit(onSubmit)}
        >
            <Input
                label={'Введите комментарий'}
                {...register('comment')}
                error={errors.comment?.message}
            />
            <button className={'border-1 p-1! rounded-md hover:bg-blur-100 cursor-pointer'}>
                Отправить
            </button>
        </form>
    );
});
