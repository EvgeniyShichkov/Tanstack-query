import { api } from '@/core/api/api.ts';
import type { User } from '@/modules/Auth';
import { UserSchema } from '@/modules/Auth/const/schema.ts';

export type Args = { username: string; password: string };

export async function authApi({ username, password }: Args) {
    const response = await api.post<User>('/login', { username, password });
    return UserSchema.parse(response.data);
}

export async function getUserCurrentUser(id: number) {
    const response = await api<User>(`/users/${id}`);
    return UserSchema.parse(response.data);
}
