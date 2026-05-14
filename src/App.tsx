import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import DocumentSearch from './pages/DocumentSearch';
import CustomerForm from './pages/CustomerForm';
import RiskReport from './pages/RiskReport';
import ActiveCases from './pages/ActiveCases';
import Alerts from './pages/Alerts';
import APIIntegrations from './pages/APIIntegrations';
import Statistics from './pages/Statistics';
import History from './pages/History';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState('Dashboard');

  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        <Sidebar setCurrentSection={setCurrentSection} />
        <div className="flex-1 flex flex-col">
          <Topbar currentSection={currentSection} />
          <div className="flex-1 overflow-auto p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/search" element={<DocumentSearch />} />
              <Route path="/form" element={<CustomerForm />} />
              <Route path="/report" element={<RiskReport />} />
              <Route path="/cases" element={<ActiveCases />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/api" element={<APIIntegrations />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;
