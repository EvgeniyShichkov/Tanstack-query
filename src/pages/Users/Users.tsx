import type { FC } from 'react';
import {UsersList} from "../../components/UsersList/UsersList.tsx";
import {UsersCreateForm} from "../../components/UsersCreateForm/UsersCreateForm.tsx";

export interface IUsersProps {
    className?: string;
}

export const Users: FC<IUsersProps> = () => {
    return (
        <div className={'flex flex-col gap-4'}>
            <UsersCreateForm/>
            <UsersList/>
        </div>
    );
};

