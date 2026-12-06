import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from '@tanstack/react-query-devtools'
import {router} from "./routing/router.ts";
import {RouterProvider} from "react-router";
import './index.css'


export const queryClient = new QueryClient({
    // defaultOptions: {
    //     queries: {
    //         staleTime: 1000 * 60 * 5
    //     }
    // }
})
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <ReactQueryDevtools initialIsOpen={false}/>
            <RouterProvider router={router}/>
        </QueryClientProvider>
    </StrictMode>,
)
