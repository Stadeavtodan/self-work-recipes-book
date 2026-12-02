import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {index: true, Component: HomePage},
            {path: 'recipes', Component: RecipesPage},
            {path: 'recipes/:id', Component: RecipesPage},
            {path: 'about', Component: AboutPage},
            {path: '*', Component: NotFoundPage}
        ]
    }
])