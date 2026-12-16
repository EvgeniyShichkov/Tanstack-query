import { type FC, useCallback } from 'react';
import { Input } from '@/core/ui';
import { useAuthUser } from '@/modules/Auth/hooks/mutations/useAuthUser/useAuthUser.ts';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import { AuthSchema } from '@/modules/Auth/const/schema.ts';
import { zodResolver } from '@hookform/resolvers/zod';

export interface IAuthProps {
    className?: string;
}

type FormValues = z.infer<typeof AuthSchema>;

export const Auth: FC<IAuthProps> = () => {
    const {
        register,
        formState: { errors },
        handleSubmit,
        reset,
    } = useForm<FormValues>({
        mode: 'onSubmit',
        resolver: zodResolver(AuthSchema),
    });

    const authUserMutate = useAuthUser();

    const onSubmit: SubmitHandler<FormValues> = useCallback(
        ({ username, password }: FormValues) => {
            authUserMutate.mutate({ username, password });
            reset();
        },
        [authUserMutate, reset],
    );

    return (
        <div className={'border-1 bg-blue-100 rounded-md mt-4! p-4! w-md'}>
            <form className={'flex flex-col gap-1'} onSubmit={handleSubmit(onSubmit)}>
                <Input
                    label={'username'}
                    {...register('username')}
                    error={errors.username?.message}
                />
                <Input
                    label={'password'}
                    {...register('password')}
                    error={errors.password?.message}
                />
                <div>
                    <button type={'submit'} className={'border-1 bg-blue-100 rounded-md p-1!'}>
                        Войти
                    </button>
                </div>
            </form>
        </div>
    );
};
