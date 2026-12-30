import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import AnnouncementModal from './Components/AnnouncementModal';
import AdmissionModal from './Components/AdmissionModal';
import Home from './Pages/Home/Home';

export default function App() {
  const [activeCourseTab, setActiveCourseTab] = useState('all');
  const [activeFeedbackTab, setActiveFeedbackTab] = useState('all');
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [admissionState, setAdmissionState] = useState({
    open: false,
    programme: null,
    key: 0,
  });

  const handleOpenAdmission = useCallback((programmeName) => {
    setAdmissionState((prev) => ({
      open: true,
      programme: typeof programmeName === 'string' ? programmeName : null,
      key: prev.key + 1,
    }));
  }, []);

  const handleCloseAdmission = useCallback(() => {
    setAdmissionState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleNavigateSection = useCallback((href, tab, feedbackTab) => {
    if (tab) {
      setActiveCourseTab(tab);
    }
    if (feedbackTab) {
      setActiveFeedbackTab(feedbackTab);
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
      <div className="min-h-screen bg-canvas text-ink flex flex-col">
        <Header
          onNavigateSection={handleNavigateSection}
          onOpenAdmission={() => handleOpenAdmission()}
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
                  activeFeedbackTab={activeFeedbackTab}
                  onChangeFeedbackTab={setActiveFeedbackTab}
                  onNavigateSection={handleNavigateSection}
                  onOpenAnnouncements={() => setShowAnnouncement(true)}
                  onOpenAdmission={handleOpenAdmission}
                />
              }
            />
            <Route
              path="*"
              element={
                <Home
                  activeCourseTab={activeCourseTab}
                  onChangeCourseTab={setActiveCourseTab}
                  activeFeedbackTab={activeFeedbackTab}
                  onChangeFeedbackTab={setActiveFeedbackTab}
                  onNavigateSection={handleNavigateSection}
                  onOpenAnnouncements={() => setShowAnnouncement(true)}
                  onOpenAdmission={handleOpenAdmission}
                />
              }
            />
          </Routes>
        </div>

        <Footer onNavigateSection={handleNavigateSection} />
        <ScrollToTop onOpenAdmission={() => handleOpenAdmission()} />

        <AnnouncementModal
          isOpen={showAnnouncement}
          onClose={() => setShowAnnouncement(false)}
          onViewNews={handleViewNews}
          onOpenAdmission={() => handleOpenAdmission()}
        />

        <AdmissionModal
          key={admissionState.key}
          isOpen={admissionState.open}
          defaultProgramme={admissionState.programme}
          onClose={handleCloseAdmission}
        />
      </div>
    </BrowserRouter>
  );
}
