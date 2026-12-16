import type { RootState } from '@/app/store/store.ts';

export const getPostsFilter = (state: RootState) => state.postsFilter.page ?? 1;

export const getPostsFilterLimit = (state: RootState) => state.postsFilter.limit ?? 10;

export const getPostsFilterSearchText = (state: RootState) => state.postsFilter.searchText ?? '';
