import {type FC, useState} from 'react';
import {useUserQuery} from "../../hooks/users/userQuery.ts";
import {useDeleteUserMutations} from "../../hooks/users/usersMutations.ts";
import type {User} from "../../types";

export interface IUsersListProps {
    className?: string;
}

export const UserItem: FC<{ user: User }> = ({user}) => {

    const userDeleteMutation = useDeleteUserMutations()

    const onHandleDeleteUser = (id: number) => {
        userDeleteMutation.mutate(id)
    }
    return (
        <li className={'flex gap-2 border-gray-300 p-2 rounded-md'}>
            <span>{user.id}</span>
            <span>{user.age}</span>
            <span>{user.username}</span>
            <button onClick={() => onHandleDeleteUser(user.id)}>
                {userDeleteMutation.isPending ? 'Удаление...' : 'Удалить'}
            </button>
        </li>
    )
}

export const UsersList: FC<IUsersListProps> = ({className}) => {

    const [page, setPage] = useState(1)

    const {data: users} = useUserQuery({page})

    const limit = 10;
    const totalCount = users?.totalCount ?? 0;         // NaN больше невозможен
    const maxCountPages = Math.max(1, Math.ceil(totalCount / limit))

    return (
        <div className={className}>
            <ul>
                {users?.data?.map(user => <UserItem key={user.id} user={user}/>)}
            </ul>
            <div>
                {new Array(maxCountPages).fill(0).map((_, i) => (
                    <button className={'border border-2'} key={i + 1} onClick={() => setPage(i + 1)}>{i + 1}</button>
                ))}
            </div>
            {/*<button onClick={() => setPage(prev => prev - 1)}>Назад</button>*/}
            {/*<span>{page}</span>*/}
            {/*<button onClick={() => setPage(prev => prev + 1)}>Вперед</button>*/}
        </div>
    )

};