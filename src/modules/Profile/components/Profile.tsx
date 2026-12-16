import { type FC, useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import { useGetUser } from '@/modules/Auth';
import { setNotification } from '@/modules/Notification/services/setNotification/setNotification.ts';
import { ProfileFormSchema, type ProfileFormValues } from '@/modules/Profile/const/schema.ts';
import { useEditProfile } from '@/modules/Profile/hooks/mutations/useEditProfile/useEditProfile.ts';

import { MultiForm } from '@/core/components';

export interface IProfileProps {
    className?: string;
    profileId?: string;
}

export const Profile: FC<IProfileProps> = () => {
    const [step, setStep] = useState(1);
    const { data, isPending, isError, error } = useGetUser();
    const editProfileMutation = useEditProfile();

    useEffect(() => {
        if (isError) {
            setNotification({ type: 'danger', message: error.message });
        }
    }, [isError, error]);

    if (isPending) {
        return (
            <div
                className={
                    'flex mt-4! p-4! rounded-md w-full animate-pulse space-x-4 size-100 bg-gray-200'
                }
            />
        );
    }

    return (
        <div className={'border-1 bg-blue-100 rounded-md mt-4! p-4!'}>
            <MultiForm<ProfileFormValues>
                onSubmit={(data) => {
                    editProfileMutation.mutate(data);
                }}
                onChangeStep={(v) => setStep(v)}
                step={step}
                values={data}
                resolver={zodResolver(ProfileFormSchema)}
                options={{
                    1: {
                        title: 'Основное',
                        fields: [
                            { field: 'name', label: 'Имя' },
                            { field: 'username', label: 'Логин', readOnly: true },
                            { field: 'email', label: 'Email', type: 'email' },
                        ],
                    },
                    2: {
                        id: 'address',
                        title: 'Адрес',
                        fields: [
                            { field: 'address.street', label: 'Улица' },
                            { field: 'address.suite', label: 'Квартира / офис' },
                            { field: 'address.city', label: 'Город' },
                        ],
                    },
                    3: {
                        id: 'company',
                        title: 'Компания',
                        fields: [
                            { field: 'company.name', label: 'Название' },
                            { field: 'company.catchPhrase', label: 'Слоган' },
                            { field: 'company.bs', label: 'Направление' },
                        ],
                    },
                }}
            />
        </div>
    );
};
