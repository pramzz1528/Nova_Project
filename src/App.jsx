import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { BrainProvider } from './context/BrainContext';

import MainLayout from './components/MainLayout';

import Auth from './pages/Auth';
import Companion from './pages/Companion';
import Dashboard from './pages/Dashboard';
import Skills from './pages/Skills';
import Profile from './pages/Profile';
import SmartCodeReview from './pages/SmartCodeReview';
import AiProjectPlanner from './pages/AiProjectPlanner';
import Settings from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <BrainProvider>
        <AuthProvider>
          <Router>
            <Routes>
              {/* Public */}
              <Route path="/auth" element={<Auth />} />

              {/* Protected (Layout Wrapped) */}
              <Route
                path="/dashboard"
                element={<MainLayout><Dashboard /></MainLayout>}
              />
              <Route
                path="/companion"
                element={<MainLayout><Companion /></MainLayout>}
              />
              <Route
                path="/skills"
                element={<MainLayout><Skills /></MainLayout>}
              />
              <Route
                path="/profile"
                element={<MainLayout><Profile /></MainLayout>}
              />
              <Route
                path="/code-review"
                element={<MainLayout><SmartCodeReview /></MainLayout>}
              />
              <Route
                path="/project-planner"
                element={<MainLayout><AiProjectPlanner /></MainLayout>}
              />
              <Route
                path="/settings"
                element={<MainLayout><Settings /></MainLayout>}
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/auth" replace />} />
            </Routes>
          </Router>
        </AuthProvider>
      </BrainProvider>
    </ThemeProvider>
  );
}

export default App; // ensuring this is here
