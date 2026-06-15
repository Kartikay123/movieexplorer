/** Application shell: navigation, routed pages, and a footer. */
import { Route, Routes } from 'react-router-dom'

import AppNavbar from './components/AppNavbar'
import ScrollToTop from './components/ScrollToTop'
import ActorDetailPage from './pages/ActorDetailPage'
import DirectorDetailPage from './pages/DirectorDetailPage'
import FavoritesPage from './pages/FavoritesPage'
import MovieDetailPage from './pages/MovieDetailPage'
import MoviesPage from './pages/MoviesPage'
import NotFoundPage from './pages/NotFoundPage'
import PeoplePage from './pages/PeoplePage'

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollToTop />
      <AppNavbar />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<MoviesPage />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
          <Route path="/actors/:id" element={<ActorDetailPage />} />
          <Route path="/directors/:id" element={<DirectorDetailPage />} />
          <Route path="/people" element={<PeoplePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="border-top border-secondary text-secondary small text-center py-3">
        Movie Explorer · Built with React, FastAPI, Tailwind &amp; Bootstrap
      </footer>
    </div>
  )
}
