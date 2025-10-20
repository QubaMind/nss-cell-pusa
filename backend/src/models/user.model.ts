export interface UserAttrs {
    _id?: string;
    email: string;
    password: string;
    role?: string;
}

export class User {
    static _data: UserAttrs[] = [];

    static async create(attrs: UserAttrs): Promise<UserAttrs> {
        const _id = (User._data.length + 1).toString();
        const user = { _id, ...attrs };
        User._data.push(user);
        return user;
    }

    static async findOne(query: Partial<UserAttrs>): Promise<UserAttrs | null> {
        return User._data.find(u => Object.keys(query).every(k => (u as any)[k] === (query as any)[k])) || null;
    }
}

export default User;
