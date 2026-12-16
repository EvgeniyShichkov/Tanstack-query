import { useMutation } from '@tanstack/react-query';
import { AUTH_USER } from '@/modules/Auth/const/keys.ts';
import { authApi } from '@/modules/Auth/api/authApi.ts';
import { useNavigate } from 'react-router';
import { setNotification } from '@/modules/Notification/services/setNotification/setNotification.ts';
import { useDispatch } from 'react-redux';
import { authActions } from '@/modules/Auth/slice/authSlice.ts';
import type { AuthSchemaZod, UserSchemaZod } from '@/modules/Auth/const/schema.ts';

export function useAuthUser() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    return useMutation<UserSchemaZod, {}, AuthSchemaZod>({
        mutationKey: AUTH_USER,
        mutationFn: (body) => authApi(body),
        onSuccess: (data) => {
            setNotification({ type: 'success', message: 'Успешно авторизовались' });
            dispatch(authActions.setUser(data));
            navigate('/posts');
        },
        onError: (error) => {
            console.error(error);
            setNotification({ type: 'danger', message: 'Ошибка авторизации' });
        },
    });
}
