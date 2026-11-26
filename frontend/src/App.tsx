import React, { useState } from 'react';
import { AirQualityProvider } from './context/AirQualityContext';
import { UserPreferencesProvider } from './context/UserPreferencesContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { DashboardPage } from './pages/DashboardPage';
import { AirQualityPage } from './pages/AirQualityPage';
import { AssistantPage } from './pages/AssistantPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { IndoorAirPage } from './pages/IndoorAirPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { CommunityPage } from './pages/CommunityPage';
import { AboutPage } from './pages/AboutPage';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage setActiveTab={setActiveTab} />;
      case 'air-quality':
        return <AirQualityPage />;
      case 'assistant':
        return <AssistantPage />;
      case 'recommendations':
        return <RecommendationsPage />;
      case 'indoor':
        return <IndoorAirPage />;
      case 'sustainability':
        return <SustainabilityPage />;
      case 'community':
        return <CommunityPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <DashboardPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <AirQualityProvider>
      <UserPreferencesProvider>
        <div className="min-h-screen flex flex-col bg-surface-soft text-navy-950 font-sans">
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8">
            {renderActivePage()}
          </main>
          <Footer setActiveTab={setActiveTab} />
        </div>
      </UserPreferencesProvider>
    </AirQualityProvider>
  );
};

export default App;

