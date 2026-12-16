import { useCallback, useRef } from 'react';

type CallBack = (...args: any[]) => void;
export function useDebounce(callback: CallBack, delay: number = 100) {
    const timer = useRef<ReturnType<typeof setTimeout>>(null);
    return useCallback(
        (...args: any[]) => {
            if (timer.current) {
                clearTimeout(timer.current);
            }
            timer.current = setTimeout(() => {
                callback(...args);
            }, delay);
        },
        [callback, delay],
    );
}
