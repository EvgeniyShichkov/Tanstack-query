import { useQuery } from '@tanstack/react-query';
import { GET_USER } from '@/modules/Auth/const/keys.ts';

export function useGetUser() {
    return useQuery({
        queryKey: GET_USER,
        queryFn: () => {},
    });
}
