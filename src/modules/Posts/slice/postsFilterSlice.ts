import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface PostsFilterSlice {
    page: number;
    limit: number;
    searchText: string;
}

const initialState: PostsFilterSlice = {
    page: 1,
    limit: 10,
    searchText: '',
};

export const postsFilterSlice = createSlice({
    name: 'postsFilter',
    initialState,
    reducers: {
        setPage: (state, action: PayloadAction<number>) => {
            state.page = action.payload;
        },
        setLimit: (state, action: PayloadAction<number>) => {
            if (action) {
                state.limit = action.payload;
            }
        },
        setSearchText: (state, action: PayloadAction<string>) => {
            if (action) {
                state.searchText = action.payload;
            }
        },
    },
});

export const { actions: postsFilterActions } = postsFilterSlice;
export const { reducer: postsFilterReducers } = postsFilterSlice;
