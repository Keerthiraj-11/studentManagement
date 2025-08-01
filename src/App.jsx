import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './Login';
import DashboardLayout from './DashboardLayout';
import DashboardPage from './DashboardPage';
import VirtualProgram from './VirtualProgram';
import ScholarProgram from './ScholarProgram';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="virtual-program" element={<VirtualProgram />} />
          <Route path="scholar-program" element={<ScholarProgram />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;