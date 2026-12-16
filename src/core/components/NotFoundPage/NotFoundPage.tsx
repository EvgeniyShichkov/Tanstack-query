import { type FC } from 'react';
import { useNavigate } from 'react-router';

export interface NotFoundPageProps {
    className?: string;
}

export const NotFoundPage: FC<NotFoundPageProps> = ({ className = '' }) => {
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate('/');
    };

    const handleGoBack = () => {
        navigate(-1);
    };

    return (
        <div
            className={`flex flex-col items-center justify-center min-h-[70vh] px-4 text-center ${className}`}
        >
            <h1 className="text-8xl font-extrabold text-gray-800 tracking-wider">404</h1>

            <h2 className="mt-4 text-2xl font-semibold text-gray-700">Страница не найдена</h2>

            <p className="mt-2 max-w-md text-gray-500">
                Возможно, она была удалена, переименована или вы перешли по неверной ссылке.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-4">
                <button
                    type="button"
                    onClick={handleGoBack}
                    className="px-5 py-2.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                >
                    Назад
                </button>

                <button
                    type="button"
                    onClick={handleGoHome}
                    className="px-5 py-2.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer"
                >
                    На главную
                </button>
            </div>
        </div>
    );
};
