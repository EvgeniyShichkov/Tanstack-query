import { type FC, useCallback } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import css from './Header.module.css';
import { useAppDispatch } from '@/app/store/hooks.ts';
import { authActions } from '@/modules/Auth/slice/authSlice.ts';

interface IHeaderProps {
    className?: string;
}

export const Header: FC<IHeaderProps> = ({ className }) => {
    const isFetching = useIsFetching();
    const isMutations = useIsMutating();

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const logout = useCallback(() => {
        dispatch(authActions.removeUser());
        navigate('auth');
    }, [dispatch, navigate]);

    let title;
    if (isFetching > 0) {
        title = <span className={'text-green-400'}>isFetching</span>;
    } else if (isMutations > 0) {
        title = <span className={'text-yellow-400'}>isMutations</span>;
    } else {
        title = <span>Tanstack query</span>;
    }

    return (
        <div className={[css.Header, className].filter(Boolean).join(', ')}>
            <h3>{title}</h3>
            <div className={css.Links}>
                <NavLink
                    to={'/users'}
                    className={({ isActive }) => (isActive ? 'text-blue-200' : '')}
                >
                    Пользователи
                </NavLink>
                <NavLink
                    to={'/posts'}
                    className={({ isActive }) => (isActive ? 'text-blue-200' : '')}
                >
                    Посты
                </NavLink>
                <button onClick={logout} className={'cursor-pointer'}>
                    logout
                </button>
            </div>
        </div>
    );
};
