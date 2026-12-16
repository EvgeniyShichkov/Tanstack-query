import { type ChangeEvent, type FC, memo, useState } from 'react';

import type { Todo } from '@/modules/Todos';

export interface ITodoItemProps {
    className?: string;
    todo: Todo;
    onChange?: (todo: Todo) => void;
}

export const TodoItem: FC<ITodoItemProps> = memo(({ todo, onChange }) => {
    const [checked, setChecked] = useState(todo.completed);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setChecked(e.target.checked);
        onChange?.({ ...todo, completed: e.target.checked });
    };
    return (
        <div className={'flex flex-col p-2! border-1 rounded-md'}>
            <p>
                id: <strong>{todo.id}</strong>
            </p>
            <p>
                userId: <strong>{todo.userId}</strong>
            </p>
            <p>
                title: <strong>{todo.title}</strong>
            </p>
            <div className={'flex flex-row items-center gap-1'}>
                <label htmlFor={`completed.${todo.id}`}>completed: </label>
                <input
                    id={`completed.${todo.id}`}
                    type={'checkbox'}
                    checked={checked}
                    onChange={handleChange}
                />
            </div>
        </div>
    );
});
