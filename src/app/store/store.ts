import { configureStore } from '@reduxjs/toolkit';
import { postsFilterReducers } from '@/modules/Posts/slice/postsFilterSlice.ts';
import { postDetailsReducers } from '@/modules/Posts/slice/postDetailsSlice.ts';
import { notificationReducers } from '@/modules/Notification/slice/notificationSlice.ts';
import { authReducers } from '@/modules/Auth/slice/authSlice.ts';

export const store = configureStore({
    reducer: {
        postsFilter: postsFilterReducers,
        postDetails: postDetailsReducers,
        notification: notificationReducers,
        auth: authReducers,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
