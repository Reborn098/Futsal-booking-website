import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Registration.jsx';
import Dashboard from './pages/Dashboard.jsx';
import VenueList from './pages/VenueList.jsx';
import { Toaster } from 'react-hot-toast';
import About from './pages/About';
import Contact from './pages/Contact';
import Header from './components/Header';


const App = () => {
  return (
    <Router>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            fontSize: '15px',
            padding: '14px 20px',
            borderRadius: '8px',
          },
        }}
      />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* ✅ Add this line */}
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
