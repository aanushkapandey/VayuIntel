import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import HomePage from './features/home/HomePage'
import AircraftExplorerPage from './features/aircraft/AircraftExplorerPage'
import SquadronExplorerPage from './features/squadrons/SquadronExplorerPage'
import CompareAircraftPage from './features/comparison/CompareAircraftPage'
import IafLegendsPage from './features/legends/IafLegendsPage'
import AviationHistoryPage from './features/history/AviationHistoryPage'
import AskVayuIntelPage from './features/chat/AskVayuIntelPage'
import FactCheckerPage from './features/fact-checker/FactCheckerPage'
import NotFoundPage from './routes/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="aircraft" element={<AircraftExplorerPage />} />
        <Route path="squadrons" element={<SquadronExplorerPage />} />
        <Route path="compare" element={<CompareAircraftPage />} />
        <Route path="legends" element={<IafLegendsPage />} />
        <Route path="history" element={<AviationHistoryPage />} />
        <Route path="ask" element={<AskVayuIntelPage />} />
        <Route path="fact-checker" element={<FactCheckerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
