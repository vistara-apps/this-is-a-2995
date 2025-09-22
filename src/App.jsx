import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { CreatePage } from './pages/CreatePage';
import { DashboardPage } from './pages/DashboardPage';
import { LearningPathPage } from './pages/LearningPathPage';
import { ContentProvider } from './context/ContentContext';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <UserProvider>
      <ContentProvider>
        <Router>
          <AppShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/create" element={<CreatePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/learning-path/:pathId" element={<LearningPathPage />} />
            </Routes>
          </AppShell>
        </Router>
      </ContentProvider>
    </UserProvider>
  );
}

export default App;