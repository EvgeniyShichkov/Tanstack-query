import { createBrowserRouter } from 'react-router';

import { App } from '@/app';
import { ProtectedRoute } from '@/app/routing/ProtectedRoute/ProtectedRoute.tsx';

import { Forbidden, NotFoundPage } from '@/core/components';

import { AuthPage, PostDetailsPage, PostsPage, ProfilePage, TodosPage } from '@/pages';

export const router = createBrowserRouter([
    {
        Component: ProtectedRoute,
        children: [
            {
                path: '/',
                Component: App,
                children: [
                    {
                        index: true,
                        path: 'posts',
                        Component: PostsPage,
                        handle: { roles: ['admin', 'manager', 'user'] },
                    },
                    {
                        path: 'post/:postId',
                        Component: PostDetailsPage,
                        handle: { roles: ['admin', 'user'] },
                    },
                    {
                        path: 'profile/:profileId',
                        Component: ProfilePage,
                        handle: { roles: ['admin'] },
                    },
                    {
                        path: 'todos',
                        Component: TodosPage,
                    },
                ],
            },
        ],
    },
    {
        path: '/auth',
        Component: AuthPage,
    },
    {
        path: '/forbidden',
        Component: Forbidden,
    },
    {
        path: '*',
        Component: NotFoundPage,
    },
]);
