import type { RootState } from '@/app/store/store.ts';

export const getPostDetailsForm = (state: RootState) => state.postDetails.form;

export const getPostDetailsData = (state: RootState) => state.postDetails.data;
