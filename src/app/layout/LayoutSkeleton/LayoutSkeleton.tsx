import { type FC, memo } from 'react';

export const LayoutSkeleton: FC = memo(() => (
    <div className={'flex flex-col gap-4 mt-4! p-4!'}>
        <div className={'flex rounded-md w-full animate-pulse space-x-4 size-15 bg-gray-200'} />

        <div className={'flex rounded-md w-full animate-pulse space-x-4 size-200 bg-gray-200'} />
    </div>
));
