import { Header } from './components/Header/Header.tsx';
import { Outlet } from 'react-router';
import { type FC, Suspense } from 'react';
import css from './App.module.css';

export const App: FC = () => {
    return (
        <div className={css.App}>
            <div className={css.Header}>
                <Header />
            </div>
            <div className={css.Content}>
                <Suspense fallback={<div>...идет загрузка, подождите</div>}>
                    <Outlet />
                </Suspense>
            </div>
        </div>
    );
};
