import { type InputHTMLAttributes, memo, useMemo } from 'react';
import {
    type DefaultValues,
    type FieldValues,
    type Path,
    type Resolver,
    type SubmitHandler,
    useForm,
} from 'react-hook-form';

import { Input } from '@/core/ui';

type FieldItem<T extends FieldValues> = {
    label: string;
    field: Path<T>;
    [key: PropertyKey]: unknown;
} & InputHTMLAttributes<HTMLInputElement>;

export type FieldOptions<T extends FieldValues> = {
    id?: string;
    title: string;
    fields: FieldItem<T>[];
};

export interface IMultiFormProps<T extends FieldValues> {
    className?: string;
    options: Record<number, FieldOptions<T>>;
    step: number;
    onChangeStep: (step: number) => void;
    resolver?: Resolver<T>;
    onSubmit: SubmitHandler<T>;
    defaultValues?: DefaultValues<T>;
    values?: T;
}

const MultiFormComponent = <T extends FieldValues>({
    options,
    step,
    onChangeStep,
    resolver,
    defaultValues,
    values,
    onSubmit,
}: IMultiFormProps<T>) => {
    const stepKeys = useMemo(() => Object.keys(options), [options]);

    const {
        register,
        formState: { errors, isValid },
        handleSubmit,
        reset,
    } = useForm({ mode: 'all', resolver, defaultValues, values });

    const handleFormSubmit: SubmitHandler<T> = async (data, event) => {
        await onSubmit(data, event);
        reset();
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)}>
            <nav>
                <h4>{options[step].title}</h4>
                <ol className={'flex w-full justify-center'}>
                    {stepKeys.map((stepNumber, idx) => {
                        const isFirst = idx === 0;
                        const isCompleted = Number(stepNumber) < step;
                        const isCurrent = Number(stepNumber) === step;
                        const isActiveOrCompleted = Number(stepNumber) <= step;

                        const currentColor = isCurrent
                            ? 'border-blue-500 bg-blue-500 text-white'
                            : '';

                        const completeColor = isCompleted
                            ? 'border-blue-500 text-blue-500'
                            : 'border-gray-300 text-gray-500';

                        return (
                            <li
                                key={stepNumber}
                                className={`flex items-center ${!isFirst ? 'flex-1' : ''}`}
                            >
                                {!isFirst && (
                                    <hr
                                        className={`w-full ${isActiveOrCompleted ? 'border-blue-500 text-blue-500' : ''}`}
                                    />
                                )}
                                <button
                                    type="button"
                                    onClick={() => onChangeStep(Number(stepNumber))}
                                    className={`size-9 cursor-pointer rounded-full border transition-colors ${currentColor} ${completeColor}`}
                                >
                                    {stepNumber}
                                </button>
                            </li>
                        );
                    })}
                </ol>
            </nav>
            <div>
                {options[step]?.fields?.map(({ field, label, ...otherProps }) => (
                    <Input
                        key={field}
                        label={label}
                        {...otherProps}
                        {...register(field)}
                        error={errors[field]?.message as string}
                    />
                ))}
            </div>
            <button
                disabled={!isValid}
                className={`border-1 p-2! mt-2! rounded-md cursor-pointer ${!isValid ? 'opacity-50' : ''}`}
            >
                Редактировать
            </button>
        </form>
    );
};

export const MultiForm = memo(MultiFormComponent) as typeof MultiFormComponent;
