import { type FC, type InputHTMLAttributes, memo, useId } from 'react';

export interface IInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
    className?: string;
    label?: string;
    error?: string;
}

export const Input: FC<IInputProps> = memo(({ label, error, ...otherProps }) => {
    const id = useId();

    return (
        <div className={'flex flex-col gap-1 w-full'}>
            {label && <label htmlFor={id}>{label}</label>}
            <input className={'border-1 p-1! rounded-md'} id={id} {...otherProps} />
            {error && <small className={'text-red-500'}>{error}</small>}
        </div>
    );
});
