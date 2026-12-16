import type { FC } from 'react';
import { useParams } from 'react-router';

import { Profile } from '@/modules/Profile';

export interface IProfilePageProps {
    className?: string;
}

const ProfilePage: FC<IProfilePageProps> = () => {
    const { profileId } = useParams<{ profileId: string }>();
    if (!profileId) {
        return (
            <div>
                <h3>{profileId}: не найден!</h3>
            </div>
        );
    }
    return (
        <div>
            <Profile profileId={profileId} />
        </div>
    );
};

export default ProfilePage;
