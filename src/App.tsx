/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { FlutedGlassBg } from './components/layout/FlutedGlassBg';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { InAppBrowserBanner } from './components/guards/InAppBrowserBanner';
import { AuthModal } from './components/guards/AuthModal';
import { ToastViewport } from './components/ui/ToastViewport';
import { PreviewControlDrawer } from './components/ui/PreviewControlDrawer';
import { StartingZone } from './pages/StartingZone';
import { MainPage } from './pages/MainPage';
import { CvAptPage } from './pages/CvAptPage';
import { InterviewPage } from './pages/InterviewPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { FinalPage } from './pages/FinalPage';
import { ProfilePage } from './pages/ProfilePage';

const AppShell: React.FC = () => {
  const { route } = useAppState();

  const isStartingZone = route === '/';

  const renderPage = () => {
    switch (route) {
      case '/main':
        return <MainPage />;
      case '/cv-apt':
        return <CvAptPage />;
      case '/interview':
        return <InterviewPage />;
      case '/assessment':
        return <AssessmentPage />;
      case '/final':
        return <FinalPage />;
      case '/profile':
        return <ProfilePage />;
      default:
        return <MainPage />;
    }
  };

  return (
    <>
      <div className="relative z-30">
        <InAppBrowserBanner />
      </div>
      {isStartingZone ? (
        <StartingZone />
      ) : (
        <div className="relative flex min-h-screen flex-col">
          <FlutedGlassBg variant={route === '/main' ? 'main' : 'subtle'} />
          <Header />
          <main className="relative z-10 flex-1">{renderPage()}</main>
          <Footer />
        </div>
      )}

      <AuthModal />
      <ToastViewport />
      <PreviewControlDrawer />
    </>
  );
};

export default function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  );
}
