import { z } from 'zod';

export const ProfileFormSchema = z.object({
    id: z.number().optional(),
    name: z.string().min(1, 'Введите имя'),
    username: z.string().readonly(),
    email: z.string().email('Некорректный email'),
    address: z
        .object({
            street: z.string().min(1, 'Введите улицу'),
            suite: z.string().min(1, 'Введите квартиру или офис'),
            city: z.string().min(1, 'Введите город'),
            zipcode: z.string(),
            geo: z
                .object({
                    lat: z.string(),
                    lng: z.string(),
                })
                .optional(),
        })
        .optional(),
    company: z
        .object({
            name: z.string().min(1, 'Введите название компании'),
            catchPhrase: z.string().min(1, 'Введите слоган'),
            bs: z.string().min(1, 'Введите направление'),
        })
        .optional(),
});

export type ProfileFormValues = z.infer<typeof ProfileFormSchema>;
