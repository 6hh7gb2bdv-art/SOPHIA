import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './layouts/AppShell'
import HomePage from '../features/home/HomePage'
import PlaceholderPage from '../shared/components/PlaceholderPage'
import NotFoundPage from '../shared/components/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="academy" element={<PlaceholderPage title="Académie" />} />
        <Route
          path="palaces"
          element={<PlaceholderPage title="Mes palais" />}
        />
        <Route
          path="systems"
          element={<PlaceholderPage title="Atelier des systèmes" />}
        />
        <Route
          path="training"
          element={<PlaceholderPage title="Entraînement" />}
        />
        <Route
          path="library"
          element={<PlaceholderPage title="Révisions / Bibliothèque" />}
        />
        <Route path="settings" element={<PlaceholderPage title="Réglages" />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
