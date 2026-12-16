import type { RootState } from '@/app/store/store.ts';

export const getUser = (state: RootState) => state.auth.user;

export const getInited = (state: RootState) => state.auth.inited;
