import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import HomePage from '../pages/HomePage'
import HistoricalPage from '../pages/HistoricalPage'
import TopicsPage from '../pages/TopicsPage'
import PodcastsPage from '../pages/PodcastsPage'
import SubscriptionPage from '../pages/SubscriptionPage'
import TenOfTenPage from '../pages/TenOfTenPage'
import Mp4Page from '../pages/Mp4Page'
import LasPymeHablanPage from '../pages/LasPymeHablanPage'
import BuzonPage from '../pages/BuzonPage'
import NotFoundPage from '../pages/NotFoundPage'
import TopicDetailPage from '../pages/TopicDetailPage'
import IssueDetailPage from '../pages/IssueDetailPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFoundPage />,
   children: [
    { index: true, element: <HomePage /> },
    { path: 'historico', element: <HistoricalPage /> },
    { path: 'historico/:id', element: <IssueDetailPage /> },
    { path: 'tematicas', element: <TopicsPage /> },
    { path: 'tematicas/:slug', element: <TopicDetailPage /> },
    { path: 'podcasts', element: <PodcastsPage /> },
    { path: 'suscripcion', element: <SubscriptionPage /> },
    { path: '10-de-10', element: <TenOfTenPage /> },
    { path: 'mp4', element: <Mp4Page /> },
    { path: 'las-pyme-hablan', element: <LasPymeHablanPage /> },
    { path: 'buzon', element: <BuzonPage /> },
],
  },
])

export default router