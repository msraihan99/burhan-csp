import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import { api } from './lib/api';
import { FALLBACK_NOTICES, FALLBACK_SERVICES, FALLBACK_STATS } from './lib/fallbackData';
import AboutPage from './pages/AboutPage';
import AdminPage from './pages/AdminPage';
import CalculatorsPage from './pages/CalculatorsPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import SchemesPage from './pages/SchemesPage';
import ServicesPage from './pages/ServicesPage';
import TrackPage from './pages/TrackPage';
import type { BankingService, CspStats, Notice } from './types';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  const [services, setServices] = useState<BankingService[]>(FALLBACK_SERVICES);
  const [notices, setNotices] = useState<Notice[]>(FALLBACK_NOTICES);
  const [stats, setStats] = useState<CspStats>(FALLBACK_STATS);
  const [backendOnline, setBackendOnline] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [svc, ntc, st] = await Promise.all([
        api.getServices(),
        api.getNotices(),
        api.getStats(),
      ]);
      setServices(svc);
      setNotices(ntc);
      setStats(st);
      setBackendOnline(true);
    } catch {
      setBackendOnline(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout notices={notices} backendOnline={backendOnline}>
        <Routes>
          <Route path="/" element={<HomePage services={services} stats={stats} />} />
          <Route path="/services" element={<ServicesPage services={services} />} />
          <Route path="/schemes" element={<SchemesPage />} />
          <Route path="/calculators" element={<CalculatorsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/track" element={<TrackPage />} />
          <Route
            path="/contact"
            element={<ContactPage services={services} onCreated={loadData} />}
          />
          <Route path="/admin" element={<AdminPage onDataChanged={loadData} />} />
          <Route path="*" element={<HomePage services={services} stats={stats} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
