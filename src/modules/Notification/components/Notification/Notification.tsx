import { type FC, memo } from 'react';

export interface INotificationProps {
    className?: string;
    notification: {
        message: string;
        type: 'success' | 'danger';
    };
    onClose?: () => void;
}

export const Notification: FC<INotificationProps> = memo(({ notification, onClose }) => {
    return (
        <div>
            <div
                className={`flex items-center gap-2 justify-between rounded-md p-2! border-1 shadow-md z-99 bg-white ${notification.type === 'danger' ? 'border-red-500' : 'border-green-500'}`}
            >
                <h3>{notification.message}</h3>
                <button className={'cursor-pointer hover:text-red-500'} onClick={onClose}>
                    &#10005;
                </button>
            </div>
        </div>
    );
});
