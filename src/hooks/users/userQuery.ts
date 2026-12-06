import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {usersApi} from "../../api/usersApi.ts";

export const USERS_QUERY_KEY = ['users']

export function useUserQuery({page = 1}: {page: number}) {
    return useQuery({
        queryKey: [...USERS_QUERY_KEY, page],
        queryFn: () => usersApi.getUsers(page),
        placeholderData: keepPreviousData
    })
}