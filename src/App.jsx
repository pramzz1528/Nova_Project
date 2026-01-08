import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { BrainProvider } from './context/BrainContext';
import MainLayout from './components/MainLayout';
import Auth from './pages/Auth';
import Companion from './pages/Companion';
import Dashboard from './pages/Dashboard';
import Skills from './pages/Skills';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Tasks from './pages/Tasks';
import Reminders from './pages/Reminders';
import Commands from './pages/Commands';

function App() {
  return (
    <ThemeProvider>
      <BrainProvider>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/auth" element={<Auth />} />

              {/* Authenticated Routes */}
              <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
              <Route path="/companion" element={<MainLayout><Companion /></MainLayout>} />
              <Route path="/skills" element={<MainLayout><Skills /></MainLayout>} />
              <Route path="/settings" element={<MainLayout><Settings /></MainLayout>} />
              <Route path="/profile" element={<MainLayout><Profile /></MainLayout>} />
              <Route path="/tasks" element={<MainLayout><Tasks /></MainLayout>} />
              <Route path="/reminders" element={<MainLayout><Reminders /></MainLayout>} />
              <Route path="/commands" element={<MainLayout><Commands /></MainLayout>} />

              <Route path="*" element={<Navigate to="/auth" replace />} />
            </Routes>
          </Router>
        </AuthProvider>
      </BrainProvider>
    </ThemeProvider>
  );
}

export default App;
