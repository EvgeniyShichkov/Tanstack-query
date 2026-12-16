import type { User } from '@/modules/Auth';
import type { ProfileFormValues } from '@/modules/Profile/const/schema.ts';

import { api } from '@/core/api/api.ts';

export async function editProfile(profile: ProfileFormValues) {
    if (!profile) {
        throw new Error('ProfileId must be provided');
    }
    const response = await api.patch<User>(`/users/${profile.id}`, profile);
    return response.data;
}
