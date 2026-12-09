import { Route, Routes } from 'react-router-dom'
import { useDeviceProfile } from './lib/useDeviceProfile'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'

export default function App() {
  const device = useDeviceProfile()
  return (
    <div className="grain">
      <Loader waitFor3D={device.mode === 'full'} />
      {device.finePointer && <Cursor />}
      <Nav />
      <Routes>
        <Route path="/" element={<Home device={device} />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}
