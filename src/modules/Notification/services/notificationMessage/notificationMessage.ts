import { createAsyncThunk } from '@reduxjs/toolkit';
import { notificationActions } from '@/modules/Notification/slice/notificationSlice.ts';

type notificationArgs = { message: string; type: 'success' | 'danger' };
export const notificationMessage = createAsyncThunk(
    'notification',
    async ({ message, type }: notificationArgs, { dispatch }) => {
        dispatch(notificationActions.setMessage({ message, type }));
        await new Promise((resolve) =>
            setTimeout(() => {
                resolve(dispatch(notificationActions.closeNotification()));
            }, 5000),
        );
    },
);
