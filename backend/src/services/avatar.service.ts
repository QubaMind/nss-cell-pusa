import { Avatar } from '../models/avatar.model';
import { User } from '../models/user.model';

class AvatarService {
    async createAvatar(userId: string, avatarData: any): Promise<Avatar> {
        const newAvatar = new Avatar({
            userId,
            ...avatarData,
        });
        await newAvatar.save();
        return newAvatar;
    }

    async updateAvatar(userId: string, avatarData: any): Promise<Avatar | null> {
        const updatedAvatar = await Avatar.findOneAndUpdate(
            { userId },
            avatarData,
            { new: true }
        );
        return updatedAvatar;
    }

    async getAvatar(userId: string): Promise<Avatar | null> {
        const avatar = await Avatar.findOne({ userId });
        return avatar;
    }

    async deleteAvatar(userId: string): Promise<boolean> {
        const result = await Avatar.deleteOne({ userId });
        return result.deletedCount > 0;
    }
}

export default new AvatarService();