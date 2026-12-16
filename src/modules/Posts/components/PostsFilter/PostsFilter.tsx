import { type ChangeEvent, type FC, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Input, Pagination, Select } from '@/core/ui';
import { useGetPosts } from '@/modules/Posts/hooks/queries/useGetPosts/useGetPosts.ts';
import { useSelector } from 'react-redux';
import {
    getPostsFilterLimit,
    getPostsFilter,
    getPostsFilterSearchText,
} from '@/modules/Posts/selectors/getPostsFilter.ts';
import { useAppDispatch } from '@/app/store/hooks.ts';
import { postsFilterActions } from '@/modules/Posts/slice/postsFilterSlice.ts';
import { useDebounce } from '@/core/hooks';

export interface PostsFilterProps {
    className?: string;
}

export const PostsFilter: FC<PostsFilterProps> = () => {
    const page = useSelector(getPostsFilter);
    const limit = useSelector(getPostsFilterLimit);
    const searchText = useSelector(getPostsFilterSearchText);

    const [localSearch, setLocalSearch] = useState('');

    const { data: postsData, isPending } = useGetPosts({ page, limit, searchText });

    const dispatch = useAppDispatch();

    const [_, setSearchParams] = useSearchParams(undefined);

    useEffect(() => {
        setSearchParams({ page: String(page), limit: String(limit), search: searchText });
    }, [page, limit, searchText, setSearchParams]);

    const totalCountPage = Math.ceil((postsData?.totalCount ?? 0) / limit);

    const onChangePage = useCallback(
        (value: number) => {
            dispatch(postsFilterActions.setPage(value));
        },
        [dispatch],
    );

    const onChangeLimit = useCallback(
        (value: string) => {
            dispatch(postsFilterActions.setLimit(Number(value)));
            dispatch(postsFilterActions.setPage(1));
        },
        [dispatch],
    );

    const onChangeSearchText = useCallback(
        (value: string) => {
            dispatch(postsFilterActions.setSearchText(value));
            dispatch(postsFilterActions.setPage(1));
        },
        [dispatch],
    );

    const handleDebounceText = useDebounce(onChangeSearchText, 500);

    const handleLocalSearch = useCallback(
        (e: ChangeEvent<HTMLInputElement>) => {
            setLocalSearch(e.target.value);
            handleDebounceText(e.target.value);
        },
        [handleDebounceText],
    );

    if (isPending) {
        return (
            <div
                className={
                    'w-full gap-4 mt-4! p-2! rounded-md animate-pulse space-x-4 size-30 bg-gray-200 rounded-md'
                }
            />
        );
    }

    return (
        <div className={'flex flex-col gap-4 mt-4! p-2! rounded-md border-1'}>
            <Input label={'Поиск по титулу'} onChange={handleLocalSearch} value={localSearch} />
            <div className={'flex justify-between items-center'}>
                <Pagination setPage={onChangePage} totalCountPage={totalCountPage} page={page} />
                {postsData?.data?.length && (
                    <p>
                        всего элементов на странице: <strong>{postsData?.data?.length}</strong>
                    </p>
                )}
                <Select
                    label={'Кол-во'}
                    value={limit}
                    onChange={onChangeLimit}
                    options={[
                        { value: 10, name: '10' },
                        { value: 20, name: '20' },
                        { value: 30, name: '30' },
                        { value: 50, name: '50' },
                        { value: 100, name: '100' },
                    ]}
                />
            </div>
        </div>
    );
};
