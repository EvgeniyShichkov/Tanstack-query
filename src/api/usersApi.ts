import {api} from "./api.ts";
import type {User} from "../types";

export const usersApi = {
    getUsers: (page: number) => api.get<User[]>('/users', {params: {
        _page: page,
        }}).then((res) => ({data: res.data, totalCount: res.headers['x-total-count']})),
    createUser: (user: Omit<User, 'id'>) => api.post<User>('/users', user).then((res) => res.data),
    updateUser: (user: User) => api.put(`/users/${user.id}`, user).then((res) => res.data),
    deleteUser: (id: number) => api.delete(`/users/${id}`).then((res) => res.data)
}