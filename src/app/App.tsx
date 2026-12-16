import { type FC, Suspense, useEffect } from 'react';
import { Outlet } from 'react-router';

import { Header } from '@/app/layout/Header/Header.tsx';
import { LayoutSkeleton } from '@/app/layout/LayoutSkeleton/LayoutSkeleton.tsx';
import { useAppDispatch } from '@/app/store/hooks.ts';

import { useGetUser } from '@/modules/Auth/hooks/queries/useGetUser/useGetUser.ts';
import { authActions } from '@/modules/Auth/slice/authSlice.ts';

import css from './App.module.css';

export const App: FC = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(authActions.getUserFromStorage());
    }, [dispatch]);

    useGetUser();

    return (
        <Suspense fallback={<LayoutSkeleton />}>
            <div className={css.App}>
                <div className={css.Header}>
                    <Header />
                </div>
                <div className={css.Content}>
                    <Outlet />
                </div>
            </div>
        </Suspense>
    );
};
