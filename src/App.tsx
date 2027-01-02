/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { FlutedGlassBg } from './components/layout/FlutedGlassBg';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { InAppBrowserBanner } from './components/guards/InAppBrowserBanner';
import { AuthModal } from './components/guards/AuthModal';
import { ToastViewport } from './components/ui/ToastViewport';
import { PreviewConfigModule } from './features/previewConfig';
import { MainPage } from './pages/MainPage';
import { CvAptPage } from './pages/CvAptPage';
import { InterviewPage } from './pages/InterviewPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { FinalPage } from './pages/FinalPage';
import { ProfilePage } from './pages/ProfilePage';
import { preloadBrandAssets } from './lib/preloadAssets';

const AppShell: React.FC = () => {
  const { route } = useAppState();
  const isMain = route === '/' || route === '/main';
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    preloadBrandAssets();
  }, []);

  useEffect(() => {
    if (!isMain) {
      setPointerPos(null);
      return;
    }

    let rafId: number | null = null;
    let latest: { x: number; y: number } | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      latest = { x: e.clientX, y: e.clientY };
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (latest) setPointerPos(latest);
      });
    };
    const handleMouseLeave = () => {
      latest = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      setPointerPos(null);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isMain]);

  // Lock viewport height in px so mobile address bar / toolbar hide-show never shifts layout
  useEffect(() => {
    let lastWidth = window.innerWidth;
    const lockViewportHeight = () => {
      document.documentElement.style.setProperty('--locked-vh', `${window.innerHeight}px`);
    };
    lockViewportHeight();

    const handleResize = () => {
      const nextWidth = window.innerWidth;
      if (Math.abs(nextWidth - lastWidth) >= 40) {
        lastWidth = nextWidth;
        lockViewportHeight();
      }
    };

    const handleOrientation = () => {
      window.setTimeout(() => {
        lastWidth = window.innerWidth;
        lockViewportHeight();
      }, 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleOrientation);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientation);
    };
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/':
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
      <FlutedGlassBg
        variant={isMain ? 'main' : 'subtle'}
        pointerPos={isMain ? pointerPos : null}
      />
      <div
        id="app-scroll-container"
        className="tys2-scroll-root relative z-10 flex w-full flex-col overflow-x-clip max-md:fixed max-md:inset-0 max-md:h-full max-md:overflow-y-auto max-md:overscroll-y-contain max-md:[-webkit-overflow-scrolling:touch] md:min-h-[var(--locked-vh,100svh)]"
      >
        <div className="relative z-30">
          <InAppBrowserBanner />
        </div>
        <Header />
        <main className="relative z-10 min-w-0 flex-1 overflow-x-clip">{renderPage()}</main>
        <Footer />
      </div>

      <AuthModal />
      <ToastViewport />
      <PreviewConfigModule />
    </>
  );
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Lỗi hiển thị không xác định.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[var(--locked-vh,100svh)] flex-col items-center justify-center bg-[#041026] px-6 text-center text-[#f0faf8]">
          <p className="font-mono-tabular text-xs tracking-[0.18em] text-[#6fe7c9]">
            THE YNSIGHT #2
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold">
            Đã xảy ra lỗi hiển thị
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#b7d3e0]">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 border border-[#6fe7c9] bg-[#6fe7c9] px-6 py-2.5 text-sm font-semibold text-[#041026] cursor-pointer"
          >
            Tải lại trang
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppStateProvider>
        <AppShell />
      </AppStateProvider>
    </AppErrorBoundary>
  );
}
