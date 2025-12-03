import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SelectMode from './pages/SelectMode';
import ResumeBuilder from './pages/ResumeBuilder';

import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Routes>
          <Route path="/" element={<SelectMode />} />
          <Route path="/builder" element={<ResumeBuilder />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
