import type { RouteRecord } from 'vite-react-ssg'
import { Navigate } from 'react-router-dom'
import Layout from './Layout'
import { getAllSlugs } from './lib/ratgeber'

const lazy = (importFn: () => Promise<{ default: React.ComponentType }>) =>
  () => importFn().then(m => ({ Component: m.default }))

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/Layout.tsx',
    children: [
      {
        index: true,
        lazy: lazy(() => import('./pages/Index')),
        entry: 'src/pages/Index.tsx',
      },
      {
        path: 'assessment',
        lazy: lazy(() => import('./pages/Assessment')),
        entry: 'src/pages/Assessment.tsx',
      },
      {
        path: 'beziehungsanalyse',
        element: <Navigate to="/assessment" replace />,
      },
      {
        path: 'booking',
        lazy: lazy(() => import('./pages/Booking')),
        entry: 'src/pages/Booking.tsx',
      },
      {
        path: 'legal',
        lazy: lazy(() => import('./pages/Impressum')),
        entry: 'src/pages/Impressum.tsx',
      },
      {
        path: 'impressum',
        element: <Navigate to="/legal" replace />,
      },
      {
        path: 'privacy',
        lazy: lazy(() => import('./pages/Datenschutz')),
        entry: 'src/pages/Datenschutz.tsx',
      },
      {
        path: 'datenschutz',
        element: <Navigate to="/privacy" replace />,
      },
      {
        path: 'guides',
        lazy: lazy(() => import('./pages/RatgeberIndex')),
        entry: 'src/pages/RatgeberIndex.tsx',
      },
      {
        path: 'guides/:slug',
        lazy: lazy(() => import('./pages/RatgeberArticle')),
        entry: 'src/pages/RatgeberArticle.tsx',
        getStaticPaths: () => getAllSlugs().map(slug => `/guides/${slug}`),
      },
      {
        path: 'ratgeber',
        element: <Navigate to="/guides" replace />,
      },
      {
        path: '*',
        lazy: lazy(() => import('./pages/NotFound')),
        entry: 'src/pages/NotFound.tsx',
      },
    ],
  },
]
