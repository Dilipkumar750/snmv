import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import AnnouncementModal from './Components/AnnouncementModal';
import AdmissionModal from './Components/AdmissionModal';
import Home from './Pages/Home/Home';

export default function App() {
  const [activeCourseTab, setActiveCourseTab] = useState('ug');
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [showAdmission, setShowAdmission] = useState(false);

  const handleNavigateSection = useCallback((href, tab) => {
    if (tab) {
      setActiveCourseTab(tab);
    }
    if (!href || href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleViewNews = useCallback(() => {
    handleNavigateSection('#news');
  }, [handleNavigateSection]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-ink flex flex-col">
        <Header
          onNavigateSection={handleNavigateSection}
          onOpenAdmission={() => setShowAdmission(true)}
          onOpenAnnouncements={() => setShowAnnouncement(true)}
        />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  activeCourseTab={activeCourseTab}
                  onChangeCourseTab={setActiveCourseTab}
                  onNavigateSection={handleNavigateSection}
                  onOpenAnnouncements={() => setShowAnnouncement(true)}
                  onOpenAdmission={() => setShowAdmission(true)}
                />
              }
            />
            <Route
              path="*"
              element={
                <Home
                  activeCourseTab={activeCourseTab}
                  onChangeCourseTab={setActiveCourseTab}
                  onNavigateSection={handleNavigateSection}
                  onOpenAnnouncements={() => setShowAnnouncement(true)}
                  onOpenAdmission={() => setShowAdmission(true)}
                />
              }
            />
          </Routes>
        </div>

        <Footer onNavigateSection={handleNavigateSection} />
        <ScrollToTop onOpenAdmission={() => setShowAdmission(true)} />

        <AnnouncementModal
          isOpen={showAnnouncement}
          onClose={() => setShowAnnouncement(false)}
          onViewNews={handleViewNews}
          onOpenAdmission={() => setShowAdmission(true)}
        />

        <AdmissionModal
          isOpen={showAdmission}
          onClose={() => setShowAdmission(false)}
        />
      </div>
    </BrowserRouter>
  );
}
