import type { FC } from 'react';

import { Todos } from '@/modules/Todos';

export interface ITodosPageProps {
    className?: string;
}

const TodosPage: FC<ITodosPageProps> = () => {
    return (
        <div className={'mt-4!'}>
            <Todos />
        </div>
    );
};

export default TodosPage;
