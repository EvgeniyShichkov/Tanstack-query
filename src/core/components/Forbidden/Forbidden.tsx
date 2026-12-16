import { type FC, memo } from 'react';
import { useNavigate } from 'react-router';

export const Forbidden: FC = memo(() => {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600 dark:bg-red-900/30 dark:text-red-400">
                Ошибка 403
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
                Доступ запрещен
            </h1>

            <p className="mt-4 max-w-md text-base text-gray-600 dark:text-gray-400">
                У вас недостаточно прав для просмотра этой страницы. Обратитесь к администратору или
                вернитесь назад.
            </p>

            <div className="mt-8 flex items-center gap-4">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                >
                    Назад
                </button>
                <button
                    type="button"
                    onClick={() => navigate('/posts')}
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    На главную
                </button>
            </div>
        </div>
    );
});
