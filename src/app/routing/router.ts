import { createBrowserRouter } from 'react-router';
import { App } from '../App';
import { NotFoundPage } from '@/core/components/NotFoundPage/NotFoundPage.tsx';
import { PostsPage, PostDetailsPage, UsersPage, AuthPage } from '@/pages';
import { ProtectedRoute } from '@/core/components/ProtectedRoute/ProtectedRoute.tsx';

export const router = createBrowserRouter([
    {
        Component: ProtectedRoute,
        children: [
            {
                Component: App,
                children: [
                    {
                        path: 'posts',
                        Component: PostsPage,
                    },
                    {
                        path: 'post/:postId',
                        Component: PostDetailsPage,
                    },
                    {
                        path: 'users',
                        Component: UsersPage,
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
        path: '*',
        Component: NotFoundPage,
    },
]);
