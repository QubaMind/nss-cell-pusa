export interface AvatarAttrs {
    id?: string;
    userId: string;
    url: string;
}

export class Avatar {
    id?: string;
    userId: string;
    url: string;

    constructor(attrs: AvatarAttrs) {
        this.id = attrs.id;
        this.userId = attrs.userId;
        this.url = attrs.url;
    }

    static _data: AvatarAttrs[] = [];

    static async create(attrs: AvatarAttrs): Promise<Avatar> {
        const id = (Avatar._data.length + 1).toString();
        const avatar = { id, ...attrs };
        Avatar._data.push(avatar);
        return new Avatar(avatar);
    }

    async save(): Promise<void> {
        if (!this.id) {
            this.id = (Avatar._data.length + 1).toString();
            Avatar._data.push({ id: this.id, userId: this.userId, url: this.url });
            return;
        }
        const idx = Avatar._data.findIndex(a => a.id === this.id);
        if (idx !== -1) Avatar._data[idx] = { id: this.id, userId: this.userId, url: this.url };
    }

    static async findOne(query: Partial<AvatarAttrs>): Promise<Avatar | null> {
        const found = Avatar._data.find(a => Object.keys(query).every(k => (a as any)[k] === (query as any)[k]));
        return found ? new Avatar(found) : null;
    }

    static async findOneAndUpdate(query: Partial<AvatarAttrs>, attrs: Partial<AvatarAttrs>, opts?: any): Promise<Avatar | null> {
        const idx = Avatar._data.findIndex(a => Object.keys(query).every(k => (a as any)[k] === (query as any)[k]));
        if (idx === -1) return null;
        Avatar._data[idx] = { ...Avatar._data[idx], ...(attrs as any) };
        return new Avatar(Avatar._data[idx]);
    }

    static async deleteOne(query: Partial<AvatarAttrs>): Promise<{ deletedCount: number }> {
        const before = Avatar._data.length;
        Avatar._data = Avatar._data.filter(a => !Object.keys(query).every(k => (a as any)[k] === (query as any)[k]));
        return { deletedCount: before - Avatar._data.length };
    }
}

export default Avatar;
