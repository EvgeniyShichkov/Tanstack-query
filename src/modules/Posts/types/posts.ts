import type { User } from '@/modules/Auth';

export type Post = {
    userId: number;
    id: number;
    title: string;
    body: string;
    user?: User;
};
