import { type FC } from 'react';
import { Auth } from '@/modules/Auth';

export interface IAuthPageProps {
    className?: string;
}

const AuthPage: FC<IAuthPageProps> = () => {
    return (
        <div className={'p-4! flex justify-center items-center h-screen'}>
            <Auth />
        </div>
    );
};

export default AuthPage;
