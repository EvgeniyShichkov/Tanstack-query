import { type RefObject, useEffect } from 'react';

export interface IUseInfiniteScrollOptions {
    callback?: () => void;
    triggerRef: RefObject<HTMLDivElement | null>;
    wrapperRef: RefObject<HTMLDivElement | null> | null;
}

export function useInfiniteScroll(options: IUseInfiniteScrollOptions) {
    const { callback, triggerRef, wrapperRef } = options;

    useEffect(() => {
        let observer: IntersectionObserver | null = null;
        const wrapperElement = wrapperRef?.current;
        const triggerElement = triggerRef.current;
        if (callback) {
            const options = {
                root: wrapperElement,
                rootMargin: '0px',
                threshold: 0,
            };

            observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    console.log('end');
                    callback();
                }
            }, options);

            observer.observe(triggerElement!);
        }

        return () => {
            if (observer) {
                observer.disconnect();
            }
        };
    }, [wrapperRef, triggerRef, callback]);
}
