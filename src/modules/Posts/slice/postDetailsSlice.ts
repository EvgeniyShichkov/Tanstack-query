import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type Form = {
    title: string;
    body: string;
};

interface PostDetailsSlice {
    form: Form;
    data: Form;
}

const initialState: PostDetailsSlice = {
    form: {
        title: '',
        body: '',
    },
    data: {
        title: '',
        body: '',
    },
};

export const postDetailsSlice = createSlice({
    name: 'postDetails',
    initialState,
    reducers: {
        setTitle(state, action: PayloadAction<string>) {
            state.form.title = action.payload;
        },
        setBody(state, action: PayloadAction<string>) {
            state.form.body = action.payload;
        },
        cancelEdit(state) {
            state.form = state.data;
        },
        submitEdit(state) {
            state.data = state.form;
            // state.form.title = '';
            // state.form.body = '';
        },
        init(state: PostDetailsSlice, action: PayloadAction<Form>) {
            state.data = action.payload;
            state.form = action.payload;
        },
    },
});

export const { actions: postDetailsActions } = postDetailsSlice;
export const { reducer: postDetailsReducers } = postDetailsSlice;
