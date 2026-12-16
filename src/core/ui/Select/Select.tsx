import { type ChangeEvent, type FC, memo, useId } from 'react';

export interface ISelectProps {
    className?: string;
    value: number | string;
    onChange: (value: string) => void;
    options: Array<{ value: string | number; name: string }>;
    label?: string;
}

export const Select: FC<ISelectProps> = memo(({ value, onChange, options, label }) => {
    const id = useId();

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        onChange(e.target.value);
    };
    return (
        <div className={'flex flex-col gap-1'}>
            {label && <label htmlFor={id}>{label}</label>}
            <select
                value={value}
                onChange={handleChange}
                className={'border-1 w-full rounded-md px-2! py-1!'}
            >
                {options?.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.name}
                    </option>
                ))}
            </select>
        </div>
    );
});
