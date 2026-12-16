import z from 'zod';

export const AuthSchema = z.object({
    username: z.string().trim().min(3, 'Имя должно быть больше 4 символов'),
    password: z.string().trim().min(3, 'Пароль должен быть 3 символов'),
});

export const UserSchema = z.object({
    id: z.number(),
    name: z.string(),
    username: z.string(),
    role: z.array(z.enum(['admin', 'manager', 'user'])).nonempty(),
    email: z.string(),
    address: z.object({
        street: z.string(),
        suite: z.string(),
        city: z.string(),
        zipcode: z.string(),
        geo: z
            .object({
                lat: z.string(),
                lng: z.string(),
            })
            .optional(),
    }),
    phone: z.string(),
    website: z.string(),
    company: z
        .object({
            name: z.string(),
            catchPhrase: z.string(),
            bs: z.string(),
        })
        .optional(),
});

export type AuthSchemaZod = z.infer<typeof AuthSchema>;
export type UserSchemaZod = z.infer<typeof UserSchema>;
