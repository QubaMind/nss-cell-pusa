export interface EventAttrs {
    id?: string;
    name: string;
    date?: string;
    location?: string;
}

export class Event {
    static _data: EventAttrs[] = [];

    static async create(attrs: EventAttrs): Promise<EventAttrs> {
        const id = (Event._data.length + 1).toString();
        const ev = { id, ...attrs };
        Event._data.push(ev);
        return ev;
    }

    static async find(): Promise<EventAttrs[]> {
        return Event._data;
    }

    // support find with optional query
    static async findWithQuery(query?: Partial<EventAttrs>): Promise<EventAttrs[]> {
        if (!query) return Event._data;
        return Event._data.filter(e => Object.keys(query).every(k => (e as any)[k] === (query as any)[k]));
    }

    static async findById(id: string): Promise<EventAttrs | null> {
        return Event._data.find(e => e.id === id) || null;
    }

    static async findByIdAndUpdate(id: string, attrs: Partial<EventAttrs>, opts?: any): Promise<EventAttrs | null> {
        const idx = Event._data.findIndex(e => e.id === id);
        if (idx === -1) return null;
        Event._data[idx] = { ...Event._data[idx], ...(attrs as any) };
        return Event._data[idx];
    }

    static async findByIdAndDelete(id: string): Promise<EventAttrs | null> {
        const idx = Event._data.findIndex(e => e.id === id);
        if (idx === -1) return null;
        const [deleted] = Event._data.splice(idx, 1);
        return deleted;
    }
}

export default Event;
