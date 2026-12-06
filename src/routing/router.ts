import {
    createBrowserRouter,
} from "react-router";
import App from "../App.tsx";
import {Users} from "../pages/Users/Users.tsx";
import {Posts} from "../pages/Posts/Posts.tsx";
import {PostsDetails} from "../pages/Posts/PostsDetails.tsx";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                index: true,
                path: "users",
                Component: Users,
            },
            {
                path: "posts",
                Component: Posts,
            },
            {
                path: "posts/:id",
                Component: PostsDetails,
            }
        ]
    },
]);