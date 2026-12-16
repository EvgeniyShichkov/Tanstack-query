import { type FC, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import { NavLink, useNavigate } from 'react-router';

import { useAppDispatch } from '@/app/store/hooks.ts';

import { getUser } from '@/modules/Auth';
import { authActions } from '@/modules/Auth/slice/authSlice.ts';

import css from './Header.module.css';

interface IHeaderProps {
    className?: string;
}

export const Header: FC<IHeaderProps> = ({ className }) => {
    const isFetching = useIsFetching();
    const isMutations = useIsMutating();

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const user = useSelector(getUser);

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
                    to={`/profile/${user.id}`}
                    className={({ isActive }) => (isActive ? 'text-blue-200' : '')}
                >
                    Профиль
                </NavLink>
                <NavLink
                    to={'/todos'}
                    className={({ isActive }) => (isActive ? 'text-blue-200' : '')}
                >
                    Задачи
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
