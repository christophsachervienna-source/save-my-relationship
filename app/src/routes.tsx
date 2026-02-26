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
        path: 'beziehungsanalyse',
        lazy: lazy(() => import('./pages/Assessment')),
        entry: 'src/pages/Assessment.tsx',
      },
      {
        path: 'assessment',
        element: <Navigate to="/beziehungsanalyse" replace />,
      },
      {
        path: 'booking',
        lazy: lazy(() => import('./pages/Booking')),
        entry: 'src/pages/Booking.tsx',
      },
      {
        path: 'impressum',
        lazy: lazy(() => import('./pages/Impressum')),
        entry: 'src/pages/Impressum.tsx',
      },
      {
        path: 'datenschutz',
        lazy: lazy(() => import('./pages/Datenschutz')),
        entry: 'src/pages/Datenschutz.tsx',
      },
      {
        path: 'ratgeber',
        lazy: lazy(() => import('./pages/RatgeberIndex')),
        entry: 'src/pages/RatgeberIndex.tsx',
      },
      {
        path: 'ratgeber/:slug',
        lazy: lazy(() => import('./pages/RatgeberArticle')),
        entry: 'src/pages/RatgeberArticle.tsx',
        getStaticPaths: () => getAllSlugs().map(slug => `/ratgeber/${slug}`),
      },
      {
        path: '*',
        lazy: lazy(() => import('./pages/NotFound')),
        entry: 'src/pages/NotFound.tsx',
      },
    ],
  },
]
