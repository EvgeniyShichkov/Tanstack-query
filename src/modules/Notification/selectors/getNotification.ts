import type { RootState } from '@/app/store/store.ts';

export const getNotification = (state: RootState) => state.notification;
