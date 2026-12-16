import { useQuery } from '@tanstack/react-query';
import { GET_USER } from '@/modules/Auth/const/keys.ts';
import { getUserCurrentUser } from '@/modules/Auth/api/authApi.ts';
import { getUser } from '@/modules/Auth';
import { useSelector } from 'react-redux';

export function useGetUser() {
    const user = useSelector(getUser);
    return useQuery({
        queryKey: [...GET_USER, user.id],
        queryFn: () => getUserCurrentUser(user?.id),
        enabled: !!Object.keys(user).length,
    });
}
