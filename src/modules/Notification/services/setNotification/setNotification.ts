import { store } from '@/core/store/store.ts';
import { notificationMessage } from '@/modules/Notification/services/notificationMessage.ts';

type notificationArgs = { message: string; type: 'success' | 'danger' };
export function setNotification(notification: notificationArgs) {
    return store.dispatch(notificationMessage(notification));
}
