import type {FC} from 'react';
import {Link} from 'react-router'
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {api} from "../../api/api.ts";
import type {Post} from "../../types";

export interface IPostsProps {
    className?: string;
}


async function getPosts(signal: AbortSignal) {
    const response = await api.get<Post[]>('/posts', {
        signal
    })
    return response.data
}

async function getNotification() {
    const response = await api.get<{notificationsCount: number}>('/notifications')
    return response.data
}

function PostList() {

    const queryClient = useQueryClient()

    const {data: posts, isPending, isLoading, isFetching} = useQuery({
        queryKey: ['posts'],
        queryFn: ({signal}) => getPosts(signal),
        initialData: () => [
            {id: 1, title: '######'},
            {id: 2, title: '######'},
            {id: 3, title: '######'}
        ],
    })

    const {data: notifications } = useQuery({
        queryKey: ['Notifications'],
        queryFn:  getNotification,
        retry: false,
        refetchInterval: 1000
    })

    const invalidatePosts = async () => {
        await queryClient.invalidateQueries({queryKey: ['posts']})
    }

    const refetchPosts = async () => {
        await queryClient.refetchQueries({queryKey: ['posts']})
    }

    const resetPosts = async () => {
        await queryClient.resetQueries({queryKey: ['posts']})
    }

    const cancelQuery = async () => {
        await queryClient.cancelQueries({queryKey: ['posts']})
    }

    return (
        <div>
            <button className={'btn-primary bg-blue-500'} onClick={invalidatePosts}>Invalidate</button>
            <button className={'border border-gray-300 rounded-md p-2'} onClick={refetchPosts}>refetch</button>
            <button className={'btn-primary bg-blue-500'} onClick={resetPosts}>reset</button>
            <button className={'btn-primary bg-red-500'} onClick={cancelQuery}>Отмена</button>
            <div>
                <span>notifications: <h3>{notifications?.notificationsCount}</h3></span>
            </div>
            {isPending && <div>isPending</div>}
            {isLoading && <div>isLoading</div>}
            {isFetching && <div>isFetching</div>}
            <ul>
                {posts?.map((post) => <li key={post.id}>
                    <Link to={`/posts/${post.id}`}>{post.id}.{post.title}</Link>
                </li>)}
            </ul>
        </div>
    )
}


export const Posts: FC<IPostsProps> = ({className}) => {

    return (
        <div className={className}>
            <PostList/>
        </div>
    );
};
