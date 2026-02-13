import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import VolunteerForm from './components/VolunteerForm';
import PatientForm from './components/PatientForm';
import AIChatBot from './components/AIChatBot';
import { Activity } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans">
      {/* Background decorations */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-brand-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

      <Header />

      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/volunteer" element={
            <div className="max-w-3xl mx-auto">
              <VolunteerForm />
            </div>
          } />
          <Route path="/patient" element={
            <div className="max-w-3xl mx-auto">
              <PatientForm />
            </div>
          } />
          <Route path="/ai-support" element={
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">AI Health Assistant</h2>
                <p className="text-slate-600">Get instant answers to your health queries.</p>
              </div>
              <AIChatBot />
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
