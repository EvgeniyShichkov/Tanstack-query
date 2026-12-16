import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@/modules/Auth';
import { USER } from '@/modules/Auth/const/storage.ts';

interface AuthInitialState {
    user: User;
    inited: boolean;
}

const initialState: AuthInitialState = {
    user: {} as User,
    inited: !!localStorage.getItem(USER),
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            state.inited = true;
            localStorage.setItem(USER, JSON.stringify(action.payload));
        },
        getUserFromStorage: (state) => {
            const getUser = localStorage.getItem(USER);
            if (getUser) {
                state.user = JSON.parse(getUser);
            } else {
                state.user = {} as User;
            }
        },
        removeUser: (state) => {
            state.user = {} as User;
            state.inited = false;
            localStorage.removeItem(USER);
        },
    },
});

export const { actions: authActions } = authSlice;
export const { reducer: authReducers } = authSlice;
