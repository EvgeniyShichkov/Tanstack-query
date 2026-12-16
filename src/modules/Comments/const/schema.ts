import z from 'zod';

export const schema = z.object({
    comment: z.string().trim().min(1, 'Комментарий должен быть больше 1 символа'),
});
