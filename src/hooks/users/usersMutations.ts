import {useMutation, useQueryClient} from "@tanstack/react-query";
import {usersApi} from "../../api/usersApi.ts";
import {USERS_QUERY_KEY} from "./userQuery.ts";
import type {User} from "../../types";

export function useCreateUserMutations() {
    const queryClient = useQueryClient();


    return useMutation({
        mutationKey: ['createUser'],
        mutationFn: usersApi.createUser,
        onMutate: async (data) => {
            await queryClient.cancelQueries({queryKey: USERS_QUERY_KEY});
            const previousUsers = queryClient.getQueryData<User[]>(USERS_QUERY_KEY);

            queryClient.setQueryData(USERS_QUERY_KEY, (oldData: User[]) => [data, ...oldData])

            return {previousUsers}
        },
        onSuccess: (data, _, context) => {
            queryClient.setQueryData(USERS_QUERY_KEY, [data, ...(context?.previousUsers || [])])
            console.log('User created')
        },
        onError: (_, __, context) => {
            queryClient.setQueryData(USERS_QUERY_KEY, context?.previousUsers ?? [])
            console.error('User not created')
        },
        onSettled: () => {
            console.log('finally')
        }
    })
}

export function useDeleteUserMutations() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => usersApi.deleteUser(id),
        onSuccess: async (_, idParam) => {
            queryClient.setQueryData(USERS_QUERY_KEY, (oldData: User[]) => oldData.filter((u) => u.id !== idParam))
            console.log('User success deleted')
        },
        onError: () => {
            console.error('User not deleted')
        },
        onSettled: () => {
            console.log('finally')
        }
    })
}



