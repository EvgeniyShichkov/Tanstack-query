import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface PostsSlice {}

export const postsSlice = createSlice({
    name: 'posts',
    initialState: {
        page: 0,
        limit: 10,
    },
    reducers: {
        setPage: (state, action: PayloadAction<number>) => {
            state.page = action.payload;
        },
        setLimit: (state, action: PayloadAction<number>) => {
            state.limit = action.payload;
        },
    },
});

export const { actions: postsActions } = postsSlice;
export const { reducer: postsReducers } = postsSlice;
