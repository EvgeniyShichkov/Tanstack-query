import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider } from 'react-router';

import { router } from '@/app/routing/router.ts';
import { store } from '@/app/store/store.ts';

import { NotificationProvider } from '@/modules/Notification';

import { queryClient } from '@/core/api/api.ts';
import { ErrorBoundary } from '@/core/components';

import '@/app/styles/index.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ErrorBoundary>
            <Provider store={store}>
                <NotificationProvider>
                    <QueryClientProvider client={queryClient}>
                        <ReactQueryDevtools initialIsOpen={false} />
                        <RouterProvider router={router} />
                    </QueryClientProvider>
                </NotificationProvider>
            </Provider>
        </ErrorBoundary>
    </StrictMode>,
);
