import {type FC, useState} from 'react';
import {useCreateUserMutations} from "../../hooks/users/usersMutations.ts";

export interface IUsersCreateFormProps {
    className?: string;
}

export const UsersCreateForm: FC<IUsersCreateFormProps> = ({className}) => {
    const [username, setUsername] = useState('')
    const [age, setAge] = useState('')

    const createUserMutation = useCreateUserMutations()

    const onHandleCreateUser = () => {
        if (!age || !username) return;
        createUserMutation.mutate({age: Number(age), username})
    }

    return (
        <div className={className}>
            <input className={'flex flex-col w-full gap-2 border-2 border-gray-300 p-4 rounded-md'} value={username}
                   onChange={e => setUsername(e.target.value)} placeholder={'username'} type={'text'}/>
            <input className={'flex flex-col w-full gap-2 border-2 border-gray-300 p-4 rounded-md'} value={age}
                   onChange={e => setAge(e.target.value)} placeholder={'age'} type={'number'}/>
            <button disabled={createUserMutation.isPending} className={'bg-blue-500 text-white p2 rounded-md'} onClick={onHandleCreateUser}>
                {createUserMutation.isPending ? 'Создание...' : 'Создать'}
            </button>
        </div>
    );
};