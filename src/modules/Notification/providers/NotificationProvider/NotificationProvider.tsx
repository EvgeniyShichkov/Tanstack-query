import type { FC, ReactElement } from 'react';
import { NotificationContainer } from '@/modules/Notification/components/NotificationContainer/NotificationContainer.tsx';

export interface INotificationProviderProps {
    children: ReactElement;
}

export const NotificationProvider: FC<INotificationProviderProps> = ({ children }) => {
    return (
        <>
            {children}
            <NotificationContainer />
        </>
    );
};
