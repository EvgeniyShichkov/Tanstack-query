import { useSelector } from 'react-redux';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GET_USER, getUser, type User } from '@/modules/Auth';
import { setNotification } from '@/modules/Notification/services/setNotification/setNotification.ts';
import type { ProfileFormValues } from '@/modules/Profile/const/schema.ts';

import { editProfile } from '../../../api/profileApi.ts';
import { EDIT_PROFILE } from '../../../const/keys.ts';

export function useEditProfile() {
    const user = useSelector(getUser);
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: [...EDIT_PROFILE, user.id],
        mutationFn: (data: ProfileFormValues) => editProfile({ ...data, id: user.id }),
        onMutate: async (data: ProfileFormValues) => {
            await queryClient.cancelQueries({ queryKey: GET_USER });

            const previousUser = queryClient.getQueryData([...GET_USER, user.id]);

            queryClient.setQueryData([...GET_USER, user.id], (oldData: User) => ({
                ...oldData,
                ...data,
                address: {
                    ...oldData.address,
                    ...data.address,
                },
                company: {
                    ...oldData.company,
                    ...data.company,
                },
            }));

            return { previousUser };
        },

        onSuccess: () =>
            setNotification({ message: 'Post успешно отредактирован', type: 'success' }),

        onError: (err, _, onMutateResult) => {
            queryClient.setQueryData([...GET_USER, user.id], onMutateResult?.previousUser);
            setNotification({ message: 'Ошибка при редактировании', type: 'danger' });
            console.error('Ошибка при редактировании', err);
        },

        onSettled: () => queryClient.invalidateQueries({ queryKey: GET_USER }),
    });
}
