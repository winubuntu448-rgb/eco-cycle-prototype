import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AppStateProvider } from './context/AppStateContext';
import { GuidelinesPage } from './pages/GuidelinesPage';
import { HomePage } from './pages/HomePage';
import { RegisterCitizenPage } from './pages/RegisterCitizenPage';
import { RegisterInstitutionPage } from './pages/RegisterInstitutionPage';
import { RegisterStep1Page } from './pages/RegisterStep1Page';
import { ReturnMaterialsPage } from './pages/ReturnMaterialsPage';
import { RewardsPage } from './pages/RewardsPage';

export function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <div className="flex min-h-screen flex-col bg-[#F6F3EA] text-[#14261F]">
          <Navbar />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegisterStep1Page />} />
              <Route path="/register/citizen" element={<RegisterCitizenPage />} />
              <Route path="/register/institution" element={<RegisterInstitutionPage />} />
              <Route path="/guidelines" element={<GuidelinesPage />} />
              <Route path="/rewards" element={<RewardsPage />} />
              <Route path="/return" element={<ReturnMaterialsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </AppStateProvider>
  );
}

export default App;
