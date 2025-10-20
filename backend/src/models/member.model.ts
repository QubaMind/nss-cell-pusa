export interface MemberAttrs {
    id?: string;
    name: string;
    email: string;
    role?: string;
}

export class Member {
    static _data: MemberAttrs[] = [];

    static async create(attrs: MemberAttrs): Promise<MemberAttrs> {
        const id = (Member._data.length + 1).toString();
        const member = { id, ...attrs };
        Member._data.push(member);
        return member;
    }

    static async findAll(): Promise<MemberAttrs[]> {
        return Member._data;
    }

    static async findByPk(id: string): Promise<MemberAttrs | null> {
        return Member._data.find(m => m.id === id) || null;
    }

    static async findOne(query: Partial<MemberAttrs>): Promise<MemberAttrs | null> {
        return Member._data.find(m => Object.keys(query).every(k => (m as any)[k] === (query as any)[k])) || null;
    }
}

export default Member;
