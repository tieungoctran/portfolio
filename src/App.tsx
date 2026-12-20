import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CursorSpotlight } from './components/CursorSpotlight';
import { WatercolorBackdrop } from './components/WatercolorBackdrop';
import { ThemeProvider } from './contexts/ThemeContext';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { GatewayPage } from './pages/GatewayPage';
import { ReadPage } from './pages/ReadPage';
import { StreetPage } from './pages/StreetPage';

export function App() {
  return (
    <ThemeProvider>
      <WatercolorBackdrop />
      <CursorSpotlight />
      <div className="relative z-10">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<GatewayPage />} />
            <Route path="/read" element={<ReadPage />} />
            <Route path="/street" element={<StreetPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;
