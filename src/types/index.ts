export type Post = {
    id: number;
    title: string;
}


export type User = {
    id: number
    username: string
    age: number
}

export type ResponseUser = {
    data: User[]
    totalCount: number
}