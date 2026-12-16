# TanStack Query — демо-проект

Демонстрационное SPA-приложение на **React 19 + TypeScript**, показывающее паттерны работы с серверным и клиентским состоянием с помощью **TanStack Query** и **Redux Toolkit**. Бэкенд — моковый **json-server** с кастомными эндпоинтами.

---

## Технологический стек

| Технология | Версия | Назначение |
|---|---|---|
| React | 19 | UI-библиотека |
| TypeScript | ~6 | Типизация |
| Vite | 8 | Сборщик и dev-сервер |
| TanStack Query | 5 | Серверное состояние (запросы, кэш, мутации) |
| Redux Toolkit | 2 | Клиентское состояние (UI, фильтры, auth, уведомления) |
| React Router | 8 | Роутинг |
| Axios | 1 | HTTP-клиент |
| Tailwind CSS | 4 | Утилитарные стили |
| react-hook-form | 7 | Управление формами |
| Zod | 4 | Валидация схем (формы + runtime-парсинг ответов API) |
| json-server | 0.17 | Моковый REST API |
| ESLint + Prettier | — | Линтинг и форматирование |

---

## Фичи

- **Посты** — список с пагинацией, поиском (debounce 500 мс), удалением и инлайн-редактированием. Оптимистичные мутации с роллбэком при ошибке.
- **Детали поста** — просмотр с автором, редактирование через `react-hook-form` + Zod, плавный переход из списка за счёт `placeholderData` из кэша.
- **Комментарии** — список и добавление к посту, оптимистичная вставка нового комментария в кэш.
- **Аутентификация** — логин по username, сохранение пользователя в `localStorage`, автоматическое восстановление сессии при перезагрузке.
- **RBAC** — ролевой доступ к роутам (`admin`, `manager`, `user`), редирект на `/forbidden` при нехватке прав.
- **Профиль** — многошаговая форма редактирования (основное → адрес → компания) с оптимистичным обновлением кэша `GET_USER`.
- **Todos** — бесконечный скролл через `useInfiniteQuery` + `IntersectionObserver`, toggle `completed` с оптимистичной мутацией.
- **Уведомления** — глобальные toast-уведомления (success / danger) с авто-скрытием и CSS-анимацией. Императивный API — `setNotification()` — доступен из любого модуля.
- **Ленивая загрузка страниц** — все страницы обёрнуты в `React.lazy` + `Suspense`.
- **React Query DevTools** — встроенная панель инспекции кэша и запросов.

---

## Архитектура

Проект использует **feature-based (FSD-like)** подход: код разделён по фичам-модулям, каждый модуль самодостаточен и имеет чёткую внутреннюю структуру.

```
src/
├── app/                    # Оболочка приложения
│   ├── layout/             # Header, LayoutSkeleton
│   ├── routing/            # Router, ProtectedRoute
│   ├── store/              # Redux store + типизированные хуки
│   ├── styles/             # Глобальные стили (Tailwind)
│   ├── App.tsx             # Корневой компонент с Outlet
│   └── index.ts
├── core/                   # Общая инфраструктура
│   ├── api/                # Axios-инстанс + QueryClient
│   ├── components/         # ErrorBoundary, Forbidden, InfiniteScroll, MultiForm, NotFoundPage
│   ├── hooks/              # useDebounce, useInfiniteScroll
│   └── ui/                 # Input, Pagination, Select
├── modules/                # Фичи-модули
│   ├── Auth/               # Логин, пользователь, RBAC-типы
│   ├── Posts/              # CRUD постов, фильтры, детали
│   ├── Comments/           # Комментарии к постам
│   ├── Profile/            # Редактирование профиля
│   ├── Todos/              # Todo-лист с infinite scroll
│   └── Notification/       # Глобальные toast-уведомления
├── pages/                  # Страницы-роуты (lazy-loaded)
│   ├── Auth/
│   ├── Posts/
│   ├── PostDetails/
│   ├── Profile/
│   └── Todos/
└── main.tsx                # Точка входа, провайдеры
```

### Структура модуля

Каждый модуль в `src/modules/` следует единому шаблону:

```
Module/
├── api/            # Сырые HTTP-вызовы (Axios)
├── const/          # Query-ключи, Zod-схемы, константы
├── hooks/
│   ├── queries/    # useQuery / useInfiniteQuery обёртки
│   └── mutations/  # useMutation обёртки (оптимистичные обновления)
├── slice/          # Redux Toolkit слайсы (если нужен клиентский стейт)
├── selectors/      # Селекторы из Redux
├── components/     # React-компоненты модуля
├── types/          # TypeScript-типы
└── index.ts        # Barrel — публичный API модуля
```

### Иерархия провайдеров

```
StrictMode
└── ErrorBoundary
    └── Provider (Redux)
        └── NotificationProvider
            └── QueryClientProvider
                ├── ReactQueryDevtools
                └── RouterProvider
```

---

## Серверное состояние (TanStack Query)

TanStack Query управляет **всем серверным состоянием**: загрузка данных, кэширование, инвалидация, оптимистичные мутации.

### Конфигурация

```ts
// src/core/api/api.ts
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 минут — данные считаются свежими
        },
    },
});
```

### Query-ключи

Каждый модуль определяет константные массивы ключей в `const/keys.ts`:

```ts
export const GET_POSTS = ['GET_POSTS'] as const;
export const GET_POSTS_DETAILS = ['GET_POSTS_DETAILS'] as const;
```

Ключи параметризуются аргументами (page, limit, searchText, postId) для точечной инвалидации.

### Паттерны

| Паттерн | Где используется | Зачем |
|---|---|---|
| `keepPreviousData` | `useGetPosts` | Плавная пагинация без мигания скелетона |
| `placeholderData` | `useGetPostDetails` | Берёт пост из кэша списка — нет пустого экрана при переходе |
| `useInfiniteQuery` | `useGetTodos` | Бесконечный скролл по 20 элементов |
| Оптимистичные мутации | Posts, Comments, Profile, Todos | Мгновенный UI-отклик, роллбэк при ошибке |
| `useIsFetching` / `useIsMutating` | Header | Индикатор активности запросов в реальном времени |

### Пример оптимистичной мутации (удаление поста)

```ts
onMutate: async (postId) => {
    await queryClient.cancelQueries({ queryKey: GET_POSTS });
    const previousPosts = queryClient.getQueryData(GET_POSTS);
    // Убираем пост из кэша сразу (оптимистично)
    queryClient.setQueryData(GET_POSTS, (old) => ({
        ...old,
        data: old.data.filter((p) => p.id !== postId),
        totalCount: old.totalCount - 1,
    }));
    return { previousPosts }; // контекст для роллбэка
},
onError: (_err, _postId, context) => {
    queryClient.setQueryData(GET_POSTS, context.previousPosts); // откат
},
onSettled: () => {
    queryClient.invalidateQueries({ queryKey: GET_POSTS }); // синхронизация
},
```

### React Query DevTools

Встроены в дев-режиме (`initialIsOpen: false`), позволяют инспектировать кэш, активные запросы и мутации.

---

## Клиентское состояние (Redux Toolkit)

Redux Toolkit управляет **клиентским/UI-состоянием**: фильтры, формы редактирования, аутентификация, уведомления.

### Структура стора

```ts
// src/app/store/store.ts
export const store = configureStore({
    reducer: {
        postsFilter,    // page, limit, searchText — фильтры списка постов
        postDetails,    // form + data — инлайн-редактирование поста
        notification,   // message + type — текущее toast-уведомление
        auth,           // user + inited — аутентификация
    },
});
```

### Типизированные хуки

```ts
// src/app/store/hooks.ts
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

### Разделение ответственности

| Состояние | Где хранится | Почему |
|---|---|---|
| Список постов, детали, комментарии, todos, пользователь | **TanStack Query** | Серверные данные — кэш, инвалидация, refetch |
| Фильтры постов (page, limit, search) | **Redux** | UI-состояние, не связано с сервером напрямую |
| Форма редактирования поста | **Redux** | Локальный UI-стейт формы (title, body) |
| Текущий пользователь (auth) | **Redux** + localStorage | Сессия, RBAC, инициализация при старте |
| Уведомления | **Redux** | Глобальный UI-стейт, доступ без React-контекста |

### Императивный API уведомлений

Модуль `Notification` предоставляет функцию `setNotification()`, которая диспатчит в Redux-стор напрямую, без хуков. Это позволяет вызывать уведомления из коллбэков мутаций TanStack Query:

```ts
import { setNotification } from '@/modules/Notification';

// В любой мутации:
onSuccess: () => setNotification('Пост удалён', 'success'),
onError: () => setNotification('Ошибка удаления', 'danger'),
```

---

## Бэкенд (json-server)

Моковый REST API на базе `json-server` с кастомными эндпоинтами.

### Запуск

```bash
npm run server   # http://localhost:8080
```

### Эндпоинты

| Метод | Путь | Описание |
|---|---|---|
| GET | `/posts` | Список постов (пагинация `_page`, `_limit`, поиск `q`) |
| GET | `/posts/:id` | Один пост (`_expand=user` для джоина автора) |
| PUT | `/posts/:id` | Обновление поста |
| DELETE | `/posts/:id` | Удаление поста |
| GET | `/comments` | Комментарии (фильтр по `postId`) |
| POST | `/comments` | Добавление комментария |
| GET | `/todos` | Todos (пагинация) |
| PUT | `/todos/:id` | Обновление todo |
| GET | `/users/:id` | Данные пользователя |
| PATCH | `/users/:id` | Редактирование профиля |
| POST | `/login` | Аутентификация (поиск пользователя по username) |
| GET | `/notifications` | Счётчик уведомлений (инкремент при каждом запросе) |

### Особенности

- **Искусственная задержка** 800 мс на каждый запрос — для демонстрации loading-состояний.
- **Авто-добавление `createdAt`** на POST-запросах.
- База данных (`db.json`) содержит посты, комментарии, todos и пользователей из JSONPlaceholder.

---

## Роутинг и RBAC

### Таблица роутов

| Путь | Страница | Доступ | Описание |
|---|---|---|---|
| `/auth` | AuthPage | Публичный | Логин |
| `/posts` | PostsPage | admin, manager, user | Список постов |
| `/post/:postId` | PostDetailsPage | admin, user | Детали поста + комментарии |
| `/profile/:profileId` | ProfilePage | admin | Редактирование профиля |
| `/todos` | TodosPage | без ограничений | Todo-лист |
| `/forbidden` | Forbidden | Публичный | 403 |
| `*` | NotFoundPage | Публичный | 404 |

### ProtectedRoute

Обёртка для защищённых роутов. Логика:

1. **Не инициализирован** (`!inited`) → редирект на `/auth` с сохранением целевого пути.
2. **Корневой путь** (`/`) → редирект на `/posts`.
3. **Проверка ролей** — читает `handle.roles` из метаданных роута. Если роли не пересекаются с ролями пользователя → редирект на `/forbidden`.
4. **Доступ разрешён** → рендер `<Outlet />`.

---

## Запуск

### Требования

- Node.js 18+
- npm

### Установка

```bash
npm install
```

### Разработка

```bash
npm run dev      # Vite dev-сервер (http://localhost:5173)
npm run server   # json-server (http://localhost:8080)
```

Оба сервера должны работать одновременно — dev-сервер обращается к API на `:8080`.

### Сборка

```bash
npm run build    # tsc -b && vite build
npm run preview  # Превью production-сборки
```

### Линтинг и форматирование

```bash
npm run lint          # Проверка ESLint
npm run lint:fix      # Авто-исправление
npm run format        # Форматирование Prettier
npm run format:check  # Проверка форматирования
```

---

## Структура импортов

Алиас `@/` → `src/`. Порядок импортов контролируется ESLint-правилом `simple-import-sort`:

1. Внешние пакеты (React, Redux, TanStack, Router…)
2. `app/`
3. `modules/`
4. `core/`
5. Относительные импорты (`./`, `../`)
6. Стили (`*.css`)
