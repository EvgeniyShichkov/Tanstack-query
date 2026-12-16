import { type FC } from 'react';
import { useSelector } from 'react-redux';
import { getInited } from '@/app/store/selectors/auth/getUser.ts';
import { Navigate, Outlet, useLocation } from 'react-router';

export interface IProtectedRouteProps {
    className?: string;
}

export const ProtectedRoute: FC<IProtectedRouteProps> = () => {
    const inited = useSelector(getInited);
    const location = useLocation();

    if (!inited) {
        return <Navigate to={'/auth'} state={{ from: location }} replace />;
    }
    return <Outlet />;
};
