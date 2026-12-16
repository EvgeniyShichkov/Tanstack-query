import { store } from '@/app/store/store.ts';
import { notificationMessage } from '@/modules/Notification/services/notificationMessage/notificationMessage.ts';

type notificationArgs = { message: string; type: 'success' | 'danger' };
export function setNotification(notification: notificationArgs) {
    return store.dispatch(notificationMessage(notification));
}
