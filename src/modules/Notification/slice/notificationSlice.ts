import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface NotificationSlice {
    message: string;
    type: 'success' | 'danger';
}

const initialState: NotificationSlice = {
    message: '',
    type: 'success',
};

export const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        setMessage: (state, action: PayloadAction<NotificationSlice>) => {
            state.message = action.payload.message;
            state.type = action.payload.type ?? 'success';
        },
        closeNotification: (state) => {
            state.message = '';
        },
    },
});

export const { actions: notificationActions } = notificationSlice;
export const { reducer: notificationReducers } = notificationSlice;
