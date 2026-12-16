import { type FC, useCallback, useState } from 'react';
import { useGetPostDetails } from '@/modules/Posts/hooks/queries/useGetPostDetails/useGetPostDetails.ts';
import { Input } from '@/core/ui';
import { useAppDispatch } from '@/app/store/hooks.ts';
import { postDetailsActions } from '@/modules/Posts/slice/postDetailsSlice.ts';
import { usePostEditMutation } from '@/modules/Posts/hooks/mutations/postDetailsMutation/usePostDetailsMutation.ts';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

export interface IPostDetailsProps {
    className?: string;
    postId: string;
}

type FormValues = {
    title: string;
    body: string;
};

const schema = z.object({
    title: z
        .string()
        .trim()
        .min(1, 'Заголовок обязателен!')
        .min(12, 'Заголовок должен быть больше 12 символов!')
        .max(264, 'Заголовок должен быть не больше 264 символов!'),
    body: z
        .string()
        .trim()
        .min(1, 'Описание обязательно!')
        .min(18, 'Описание должно быть больше 18 символов!')
        .max(1000, 'Описание должно быть не больше 1000 символов!'),
});

export const PostDetails: FC<IPostDetailsProps> = ({ postId }) => {
    const [isEdit, setIsEdit] = useState(false);

    const dispatch = useAppDispatch();

    const { data: post, isPending, isError, error } = useGetPostDetails(postId);
    const editPostMutate = usePostEditMutation();

    const {
        register,
        formState: { errors },
        handleSubmit,
        reset,
    } = useForm<FormValues>({
        mode: 'onChange',
        values: { title: post?.title ?? '', body: post?.body ?? '' },
        resolver: zodResolver(schema),
    });

    const handleSubmitForm = useCallback(
        (data: FormValues) => {
            dispatch(postDetailsActions.submitEdit());

            editPostMutate.mutate({
                id: post!.id,
                userId: post!.userId,
                title: data.title,
                body: data.body,
            });

            setIsEdit(false);
        },
        [dispatch, editPostMutate, post],
    );

    const handleResetForm = useCallback(() => {
        dispatch(postDetailsActions.cancelEdit());
        setIsEdit(false);
        reset();
    }, [dispatch, reset]);

    if (isPending) {
        return (
            <div
                className={
                    'flex mt-4! rounded-md w-full animate-pulse space-x-4 size-100 bg-gray-200'
                }
            />
        );
    }

    if (isError || !post) {
        return (
            <div className={'border-1 bg-blue-100 rounded-md mt-4! p-4!'}>
                <h3>{error?.message}</h3>
            </div>
        );
    }

    let form;
    if (isEdit) {
        form = (
            <>
                <Input label={'Заголовок:'} {...register('title')} error={errors.title?.message} />
                <hr className="w-full" />
                <Input label={'Статья:'} {...register('body')} error={errors.body?.message} />
            </>
        );
    } else {
        form = (
            <>
                <h2 className="px-2!">
                    Заголовок: <strong>{post?.title}</strong>
                </h2>
                <hr className="w-full" />
                <h3 className="px-2!">
                    Статья: <strong>{post?.body}</strong>
                </h3>
            </>
        );
    }

    return (
        <div className={'border-1 bg-blue-100 rounded-md mt-4! p-4!'}>
            <div className={'flex flex-col gap-2'}>
                <div className={'flex w-full justify-between'}>
                    <p className="px-2!">
                        Номер поста: <strong>{post?.id}</strong>
                    </p>
                    <div className={'flex items-center gap-2'}>
                        {!isEdit && (
                            <button
                                className={'hover:text-blue-400 cursor-pointer'}
                                onClick={() => setIsEdit(true)}
                            >
                                &#9998;
                            </button>
                        )}
                        {isEdit && (
                            <>
                                <button
                                    className={'hover:text-green-400 cursor-pointer'}
                                    onClick={handleSubmit(handleSubmitForm)}
                                >
                                    &#10003;
                                </button>
                                <button
                                    className={'hover:text-red-400 cursor-pointer'}
                                    onClick={handleResetForm}
                                >
                                    &#10005;
                                </button>
                            </>
                        )}
                    </div>
                </div>
                <hr className="w-full" />
                <h3>Автор Поста</h3>
                <p>
                    Name: <small>{post?.user?.name}</small>
                </p>
                <p>
                    Email: <small>{post?.user?.email}</small>
                </p>
                <p>
                    Phone: <small>{post?.user?.phone}</small>
                </p>
                <hr className="w-full" />
                {form}
            </div>
        </div>
    );
};
