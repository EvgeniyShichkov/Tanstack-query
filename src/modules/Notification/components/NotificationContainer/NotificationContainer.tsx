import { type FC, useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getNotification } from '@/modules/Notification/selectors/getNotification.ts';
import { Notification } from '@/modules/Notification/components/Notification/Notification.tsx';
import { notificationActions } from '@/modules/Notification/slice/notificationSlice.ts';
import { useAppDispatch } from '@/app/store/hooks.ts';
import cls from './NotificationContainer.module.css';

export interface INotificationContainerProps {
    className?: string;
}

type NotificationStatus = 'idle' | 'view' | 'closing';

const SHOW_DURATION = 4500;
const HIDE_ANIMATION_DURATION = 500;

export const NotificationContainer: FC<INotificationContainerProps> = () => {
    const notification = useSelector(getNotification);
    const dispatch = useAppDispatch();

    const [status, setStatus] = useState<NotificationStatus>('idle');

    useEffect(() => {
        let rafId: ReturnType<typeof requestAnimationFrame>;
        let startCloseTimer: ReturnType<typeof setTimeout>;
        let resetTimer: ReturnType<typeof setTimeout>;

        if (notification.message) {
            rafId = requestAnimationFrame(() => setStatus('view'));
            startCloseTimer = setTimeout(() => setStatus('closing'), SHOW_DURATION);
            resetTimer = setTimeout(() => {
                setStatus('idle');
            }, SHOW_DURATION + HIDE_ANIMATION_DURATION);
        }

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(startCloseTimer);
            clearTimeout(resetTimer);
        };
    }, [notification]);

    const onClose = useCallback(() => {
        requestAnimationFrame(() => {
            setStatus('closing');
        });
        setTimeout(() => {
            dispatch(notificationActions.closeNotification());
            setStatus('idle');
        }, 100);
    }, [dispatch]);

    const containerClasses = [cls.notification, cls[status]].filter(Boolean).join(' ');

    return (
        <div className={containerClasses}>
            <Notification notification={notification} onClose={onClose} />
        </div>
    );
};
