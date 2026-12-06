import type {FC} from 'react';
import {NavLink} from 'react-router'
import css from './Header.module.css'
import {useIsFetching, useIsMutating, useMutationState} from "@tanstack/react-query";

interface IHeaderProps {
    className?: string;
}

export const Header: FC<IHeaderProps> = ({className}) => {
    const isFetching = useIsFetching()
    const isMutations = useIsMutating()
    const data = useMutationState({filters: {mutationKey: ['createUser']}})
    console.log(data)
    return (
        <>
            {isFetching > 0 &&
                <div className={'bg-red-500 h-4 w-full absolute top top-0 left-0'}/>
            }
            {isMutations > 0 &&
                <div className={'bg-blue-500 h-4 w-full absolute top top-0 left-0'}/>
            }
            <div className={[css.Header, className].filter(Boolean).join(', ')}>
                <h3>
                    Tanstack query</h3>
                <div className={css.Links}>
                    <NavLink to={'/users'}>Пользователи</NavLink>
                    <NavLink to={'/posts'}>Посты</NavLink>
                </div>
            </div>
        </>
    );
};