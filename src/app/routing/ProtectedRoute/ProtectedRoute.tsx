import { type FC } from 'react';
import { useSelector } from 'react-redux';
import { getInited, getUser } from '@/modules/Auth/selectors/auth/getUser.ts';
import { Navigate, Outlet, useLocation, useMatches } from 'react-router';

interface RouteHandle {
    roles?: ['admin', 'manager', 'user'];
}

export const ProtectedRoute: FC = () => {
    const inited = useSelector(getInited);
    const user = useSelector(getUser);

    const location = useLocation();
    const matches = useMatches();

    if (!inited) {
        return <Navigate to={'/auth'} state={{ from: location }} replace />;
    }

    if (location.pathname === '/') {
        return <Navigate to={'/posts'} state={{ from: location }} replace />;
    }

    const currentRouteRole = (matches?.at(-1)?.handle as RouteHandle)?.roles;

    if (currentRouteRole && Object.keys(user).length) {
        if (!user.role?.some((role) => currentRouteRole?.includes(role))) {
            return <Navigate to={'/forbidden'} state={{ from: location }} replace />;
        }
    }

    return <Outlet />;
};
