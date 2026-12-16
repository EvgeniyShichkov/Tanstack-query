import { type FC, memo } from 'react';

export interface IPaginationProps {
    className?: string;
    setPage: (value: number) => void;
    totalCountPage: number;
    page: number;
}

export const Pagination: FC<IPaginationProps> = memo(({ setPage, page, totalCountPage }) => {
    if (!totalCountPage) {
        return null;
    }
    return (
        <div className={'flex flex-row gap-1'}>
            {new Array(totalCountPage).fill(0).map((_, idx) => {
                const pageIdx = idx + 1;
                const isActive = page === pageIdx;
                return (
                    <button
                        key={pageIdx}
                        onClick={() => setPage(pageIdx)}
                        className={`border-1 px-2! py-1! rounded cursor-pointer ${
                            isActive
                                ? 'bg-blue-500 text-white border-blue-500 font-semibold'
                                : 'hover:bg-blue-200'
                        }`}
                    >
                        {pageIdx}
                    </button>
                );
            })}
        </div>
    );
});
