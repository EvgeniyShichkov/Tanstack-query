import { type FC, memo, type ReactNode, useRef } from 'react';

import { useInfiniteScroll } from '../../hooks/useInfiniteScroll/useInfiniteScroll.ts';

export interface IInfiniteScrollProps {
    onLoadMore?: () => void;
    isLoading?: boolean;
    children: ReactNode;
}

export const InfiniteScroll: FC<IInfiniteScrollProps> = memo(
    ({ onLoadMore, isLoading, children }) => {
        const wrapperRef = useRef<HTMLDivElement | null>(null);
        const triggerRef = useRef<HTMLDivElement | null>(null);

        useInfiniteScroll({
            triggerRef,
            wrapperRef,
            callback: onLoadMore,
        });

        return (
            <main
                ref={wrapperRef}
                className={'flex h-full max-h-[calc(100vh-100px)] flex-col gap-4 overflow-y-auto'}
            >
                {children}
                {onLoadMore ? <div className={'h-2 shrink-0 w-full'} ref={triggerRef} /> : null}
                {isLoading && (
                    <div className={'m-auto!'}>
                        <h3>loading...</h3>
                    </div>
                )}
            </main>
        );
    },
);
